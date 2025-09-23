/**
 * Cryptographic helpers for PropertyDesk:
 * - PBKDF2-SHA256 password/PIN hashing via Web Crypto (crypto.subtle)
 * - Format: pbkdf2$iterations$salt$hash
 * - Constant-time comparison
 * - Random 6-digit PIN generation
 * - Session token generation and SHA-256 hashing
 */

function toHex(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) {
    throw new Error("Invalid hex string");
  }
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

/**
 * Constant-time string comparison to prevent timing attacks.
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Allowed characters for generated PINs (37 characters):
 * A-Z (excluding lookalikes O and I), 0-9, and @, #, $
 */
const PIN_GEN_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789@#$";
const PIN_GEN_LEN = PIN_GEN_CHARS.length; // 37
// 256 - (256 % 37) = 222. Values >= 222 are rejected to eliminate modulo bias.
const PIN_MAX_VALID_BYTE = 256 - (256 % PIN_GEN_LEN);

/**
 * Generates a random 6-character PIN drawn from the allowed set (uppercase letters,
 * digits, @, #, $) excluding lookalike characters 'O' and 'I'.
 * Uses crypto.getRandomValues with rejection sampling (zero modulo bias).
 */
export function generatePin(length = 6): string {
  let pin = "";
  const buffer = new Uint8Array(length * 4);

  while (pin.length < length) {
    crypto.getRandomValues(buffer);
    for (let i = 0; i < buffer.length && pin.length < length; i++) {
      const byte = buffer[i];
      if (byte < PIN_MAX_VALID_BYTE) {
        pin += PIN_GEN_CHARS[byte % PIN_GEN_LEN];
      }
    }
  }

  return pin;
}

/**
 * Derives a PBKDF2-SHA256 hash using Web Crypto.
 */
async function derivePbkdf2(
  pin: string,
  salt: Uint8Array,
  iterations: number
): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(pin),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt as unknown as BufferSource,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    256 // 32 bytes (256 bits)
  );

  return toHex(derivedBits);
}

/**
 * Hashes a PIN using PBKDF2-SHA256 with 100,000 iterations and a 16-byte random salt.
 * Returns formatted string: pbkdf2$iterations$salt$hash
 */
export async function hashPin(
  pin: string,
  iterations = 100000
): Promise<string> {
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const saltHex = toHex(saltBytes);
  const hashHex = await derivePbkdf2(pin, saltBytes, iterations);
  return `pbkdf2$${iterations}$${saltHex}$${hashHex}`;
}

/**
 * Verifies a PIN against a stored pbkdf2$iterations$salt$hash string using constant-time comparison.
 */
export async function verifyPin(
  pin: string,
  storedHash: string
): Promise<boolean> {
  if (!storedHash || typeof storedHash !== "string") {
    return false;
  }

  const parts = storedHash.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") {
    return false;
  }

  const iterations = parseInt(parts[1], 10);
  if (Number.isNaN(iterations) || iterations <= 0) {
    return false;
  }

  const saltHex = parts[2];
  const expectedHashHex = parts[3];

  let saltBytes: Uint8Array;
  try {
    saltBytes = fromHex(saltHex);
  } catch {
    return false;
  }

  const computedHashHex = await derivePbkdf2(pin, saltBytes, iterations);
  return timingSafeEqual(computedHashHex, expectedHashHex);
}

/**
 * Generates a cryptographically random session token (32 bytes as 64-char hex string).
 */
export function generateSessionToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

/**
 * Computes the SHA-256 hash of a session token for safe database storage.
 */
export async function hashToken(token: string): Promise<string> {
  const enc = new TextEncoder();
  const buffer = await crypto.subtle.digest("SHA-256", enc.encode(token));
  return toHex(buffer);
}

/**
 * Encrypts a plaintext string using AES-GCM with a secret key string (or process.env.SETTINGS_ENCRYPTION_KEY).
 * Output format: aes-gcm$ivHex$ciphertextHex
 */
export async function encryptSecret(
  plaintext: string,
  secretKeyString?: string
): Promise<string> {
  const secret = secretKeyString || process.env.SETTINGS_ENCRYPTION_KEY || "";
  if (!secret) {
    throw new Error("SETTINGS_ENCRYPTION_KEY is not configured.");
  }

  const enc = new TextEncoder();
  // Derive 256-bit key using SHA-256 digest of secret string
  const rawKey = await crypto.subtle.digest("SHA-256", enc.encode(secret));
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );

  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    cryptoKey,
    enc.encode(plaintext)
  );

  return `aes-gcm$${toHex(iv)}$${toHex(encryptedBuffer)}`;
}

/**
 * Decrypts an AES-GCM encrypted payload produced by encryptSecret.
 */
export async function decryptSecret(
  encryptedPayload: string,
  secretKeyString?: string
): Promise<string> {
  const secret = secretKeyString || process.env.SETTINGS_ENCRYPTION_KEY || "";
  if (!secret) {
    throw new Error("SETTINGS_ENCRYPTION_KEY is not configured.");
  }

  if (!encryptedPayload || !encryptedPayload.startsWith("aes-gcm$")) {
    return encryptedPayload; // Return raw if unencrypted
  }

  const parts = encryptedPayload.split("$");
  if (parts.length !== 3) {
    throw new Error("Invalid encrypted payload format.");
  }

  const iv = fromHex(parts[1]);
  const ciphertext = fromHex(parts[2]);

  const enc = new TextEncoder();
  const rawKey = await crypto.subtle.digest("SHA-256", enc.encode(secret));
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "AES-GCM" },
    false,
    ["decrypt"]
  );

  const ivCopy = new Uint8Array(iv.length);
  ivCopy.set(iv);
  const ciphertextCopy = new Uint8Array(ciphertext.length);
  ciphertextCopy.set(ciphertext);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: ivCopy as any },
    cryptoKey,
    ciphertextCopy as any
  );

  const dec = new TextDecoder();
  return dec.decode(decryptedBuffer);
}
