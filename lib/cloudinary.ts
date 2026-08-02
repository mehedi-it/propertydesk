import { getCloudinaryEnv } from "@/lib/cf";

export interface CloudinaryCredentials {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

/**
 * Retrieves Cloudinary configuration from Cloudflare env bindings / .dev.vars.
 * Returns credentials or throws clear error if unconfigured. Never exposes secret.
 */
export async function getCredentials(): Promise<CloudinaryCredentials> {
  const env = await getCloudinaryEnv();
  if (!env.cloudName || !env.apiKey || !env.apiSecret) {
    throw new Error("Image storage is not configured");
  }
  return {
    cloudName: env.cloudName,
    apiKey: env.apiKey,
    apiSecret: env.apiSecret,
  };
}

/**
 * Checks if image storage credentials are fully configured.
 */
export async function isCloudinaryConfigured(): Promise<boolean> {
  try {
    await getCredentials();
    return true;
  } catch {
    return false;
  }
}

/**
 * Computes SHA-1 hexadecimal hash using Web Crypto API.
 */
async function sha1Hex(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Computes SHA-1 URL-safe Base64 digest using Web Crypto API.
 */
async function sha1Base64Url(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const bytes = new Uint8Array(hashBuffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/**
 * Verifies image content via magic bytes.
 * Accepts only JPEG, PNG, and WebP.
 */
export function verifyImageMagicBytes(buffer: ArrayBuffer): {
  valid: boolean;
  mime?: string;
  ext?: string;
} {
  if (buffer.byteLength < 12) {
    return { valid: false };
  }
  const bytes = new Uint8Array(buffer.slice(0, 12));

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { valid: true, mime: "image/jpeg", ext: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { valid: true, mime: "image/png", ext: "png" };
  }

  // WebP: RIFF (bytes 0-3) + WEBP (bytes 8-11)
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { valid: true, mime: "image/webp", ext: "webp" };
  }

  return { valid: false };
}

/**
 * Signed server-side upload to Cloudinary.
 * Parameters:
 *  - type: authenticated
 *  - folder: propertydesk/properties
 *  - random public_id
 *  - SHA-1 signature over sorted params + API secret
 */
export async function uploadImageToCloudinary(
  fileBuffer: ArrayBuffer,
  mimeType: string,
  options?: {
    folder?: string;
    prefix?: string;
  }
): Promise<{
  publicId: string;
  format: string;
  bytes: number;
}> {
  const configured = await isCloudinaryConfigured();

  // Convert ArrayBuffer to Base64 Data URI (100% reliable in Cloudflare Workers / workerd)
  const uint8 = new Uint8Array(fileBuffer);
  let binary = "";
  for (let i = 0; i < uint8.byteLength; i++) {
    binary += String.fromCharCode(uint8[i]);
  }
  const base64 = btoa(binary);
  const dataUri = `data:${mimeType};base64,${base64}`;

  // Demo-safe D1 storage fallback when Cloudinary env vars are not configured
  if (!configured) {
    const MAX_D1_BYTES = Math.floor(1.5 * 1024 * 1024); // 1.5 MB
    if (fileBuffer.byteLength > MAX_D1_BYTES) {
      throw new Error("Demo D1 storage supports images up to 1.5 MB. Configure Cloudinary for larger files.");
    }
    const ext = mimeType.split("/")[1]?.split("+")[0] || "png";
    return {
      publicId: dataUri,
      format: ext,
      bytes: fileBuffer.byteLength,
    };
  }

  const creds = await getCredentials();

  const folder = options?.folder || "propertydesk/properties";
  const prefix = options?.prefix || "prop";

  const timestamp = Math.floor(Date.now() / 1000);
  const randomSuffix = crypto.randomUUID().replace(/-/g, "").substring(0, 16);
  const randomPublicId = `${prefix}_${Date.now()}_${randomSuffix}`;

  const paramsToSign: Record<string, string> = {
    folder,
    public_id: randomPublicId,
    timestamp: String(timestamp),
    type: "authenticated",
  };

  const sortedQuery = Object.keys(paramsToSign)
    .sort()
    .map((k) => `${k}=${paramsToSign[k]}`)
    .join("&");

  const stringToSign = `${sortedQuery}${creds.apiSecret}`;
  const signature = await sha1Hex(stringToSign);

  const formData = new FormData();
  formData.append("file", dataUri);
  formData.append("api_key", creds.apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("type", "authenticated");
  formData.append("folder", folder);
  formData.append("public_id", randomPublicId);
  formData.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${creds.cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    let errorDetail = `HTTP ${res.status}`;
    try {
      const errJson = (await res.json()) as { error?: { message?: string } };
      if (errJson?.error?.message) {
        errorDetail = errJson.error.message;
      }
    } catch {
      // fallback
    }
    const message = `Cloudinary upload failed: ${errorDetail}`;
    console.error(message);
    throw new Error(message);
  }

  const data = (await res.json()) as {
    public_id: string;
    format: string;
    bytes: number;
  };

  return {
    publicId: data.public_id,
    format: data.format,
    bytes: data.bytes,
  };
}

/**
 * Generates a signed delivery URL for authenticated Cloudinary assets, with optional transformation.
 * Formula: https://res.cloudinary.com/<cloud>/image/authenticated/s--<8-char-sig>--/[<transformation>/]<public_id>
 */
export async function getSignedDeliveryUrl(
  publicId: string,
  transformation?: string
): Promise<string> {
  const creds = await getCredentials();
  const path = publicId;
  const toSign = transformation ? `${transformation}/${path}` : path;
  const stringToSign = `${toSign}${creds.apiSecret}`;
  const base64Url = await sha1Base64Url(stringToSign);
  const signature = base64Url.substring(0, 8);

  const transformPrefix = transformation ? `${transformation}/` : "";
  return `https://res.cloudinary.com/${creds.cloudName}/image/authenticated/s--${signature}--/${transformPrefix}${path}`;
}

/**
 * Fetches an authenticated image server-side and streams the bytes.
 */
export async function fetchAuthenticatedImage(
  publicId: string,
  transformation?: string
): Promise<{
  body: ReadableStream<Uint8Array> | null;
  contentType: string;
}> {
  // Handle D1-stored Data URLs when Cloudinary is not configured
  if (publicId.startsWith("data:")) {
    const commaIdx = publicId.indexOf(",");
    if (commaIdx === -1) {
      throw new Error("File not found in storage");
    }
    const meta = publicId.slice(5, commaIdx);
    const contentType = meta.split(";")[0] || "image/png";
    const b64 = publicId.slice(commaIdx + 1);
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(bytes);
        controller.close();
      },
    });
    return { body: stream, contentType };
  }

  const url = await getSignedDeliveryUrl(publicId, transformation);
  const res = await fetch(url);
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error("File not found in storage");
    }
    throw new Error(`Storage fetch failed: HTTP ${res.status}`);
  }

  return {
    body: res.body,
    contentType: res.headers.get("content-type") || "image/jpeg",
  };
}

/**
 * Deletes an asset via Cloudinary's signed destroy endpoint.
 * Parameters: type=authenticated, invalidate=true.
 */
export async function deleteImageFromCloudinary(publicId: string): Promise<boolean> {
  if (publicId.startsWith("data:")) {
    return true;
  }
  const creds = await getCredentials();

  const timestamp = Math.floor(Date.now() / 1000);

  const paramsToSign: Record<string, string> = {
    invalidate: "true",
    public_id: publicId,
    timestamp: String(timestamp),
    type: "authenticated",
  };

  const sortedQuery = Object.keys(paramsToSign)
    .sort()
    .map((k) => `${k}=${paramsToSign[k]}`)
    .join("&");

  const stringToSign = `${sortedQuery}${creds.apiSecret}`;
  const signature = await sha1Hex(stringToSign);

  const formData = new FormData();
  formData.append("public_id", publicId);
  formData.append("type", "authenticated");
  formData.append("invalidate", "true");
  formData.append("timestamp", String(timestamp));
  formData.append("api_key", creds.apiKey);
  formData.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${creds.cloudName}/image/destroy`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    return false;
  }

  const data = (await res.json()) as { result?: string };
  return data.result === "ok";
}
