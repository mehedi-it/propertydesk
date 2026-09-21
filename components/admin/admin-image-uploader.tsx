"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { uploadPropertyImageAction, deletePropertyImageAction, attachMediaToPropertyAction } from "@/lib/actions/media";
import { MediaSelector, type MediaItem } from "@/components/common/media-selector";

interface AdminImageUploaderProps {
  propertyId: string;
  existingImages?: Array<{
    id: string;
    r2_key: string;
    file_name?: string | null;
    size_bytes?: number | null;
  }>;
  maxImages?: number;
}

export function AdminImageUploader({
  propertyId,
  existingImages = [],
  maxImages = 10,
}: AdminImageUploaderProps) {
  const router = useRouter();
  const [images, setImages] = useState(existingImages);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [mediaModalOpen, setMediaModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Client-side canvas compression to max 1600px and WebP (0.82)
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setSuccess(null);
    setSelectedFile(null);
    setCompressedBlob(null);
    setPreviewUrl(null);

    const file = e.target.files?.[0];
    if (!file) return;

    // Reject > 8 MB before compression
    if (file.size > 8 * 1024 * 1024) {
      setError("ফাইল সাইজ ৮ মেগাবাইটের বেশি (File exceeds maximum 8 MB limit)");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("শুধুমাত্র JPG, PNG বা WebP ছবি গ্রহণযোগ্য (Only image files allowed)");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (images.length >= maxImages) {
      setError(`প্রতি প্রপার্টিতে সর্বোচ্চ ${maxImages}টি ছবি আপলোড করা যাবে`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFile(file);
    setOriginalSize(file.size);
    setIsCompressing(true);

    try {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.src = objectUrl;

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("ছবিটি লোড করা সম্ভব হয়নি"));
      });

      // Canvas resizing to max 1600px on longest side
      const MAX_DIM = 1600;
      let targetWidth = img.naturalWidth || img.width;
      let targetHeight = img.naturalHeight || img.height;

      if (targetWidth > MAX_DIM || targetHeight > MAX_DIM) {
        if (targetWidth > targetHeight) {
          targetHeight = Math.round((targetHeight * MAX_DIM) / targetWidth);
          targetWidth = MAX_DIM;
        } else {
          targetWidth = Math.round((targetWidth * MAX_DIM) / targetHeight);
          targetHeight = MAX_DIM;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        throw new Error("Canvas context initialization failed");
      }

      // Drawing to canvas strips all EXIF metadata (GPS, camera tags)
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      URL.revokeObjectURL(objectUrl);

      // Re-encode to WebP at ~0.82 quality (or JPEG if WebP unsupported)
      let outputMime = "image/webp";
      let blob: Blob | null = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), outputMime, 0.82)
      );

      if (!blob) {
        outputMime = "image/jpeg";
        blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), outputMime, 0.82)
        );
      }

      if (!blob) {
        throw new Error("ছবি কম্প্রেস করা সম্ভব হয়নি");
      }

      setCompressedBlob(blob);
      setCompressedSize(blob.size);
      setPreviewUrl(URL.createObjectURL(blob));
    } catch (err: any) {
      setError(err.message || "কম্প্রেশনে ত্রুটি হয়েছে");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleUpload = async () => {
    if (!compressedBlob || !selectedFile) return;
    setError(null);
    setSuccess(null);
    setIsUploading(true);

    try {
      const ext = compressedBlob.type === "image/webp" ? "webp" : "jpg";
      const fileName = selectedFile.name.replace(/\.[^/.]+$/, "") + `.${ext}`;

      const formData = new FormData();
      formData.append(
        "file",
        new File([compressedBlob], fileName, { type: compressedBlob.type })
      );

      const res = await uploadPropertyImageAction(propertyId, formData);
      if (res && !res.success) {
        setError(res.error || "ছবি আপলোডে ব্যর্থ হয়েছে");
        return;
      }
      setSuccess("ছবি সফলভাবে আপলোড হয়েছে");

      if (res?.imageId && res?.publicId) {
        setImages((prev) => [
          ...prev,
          {
            id: res.imageId!,
            r2_key: res.publicId!,
            file_name: fileName,
            size_bytes: compressedBlob.size,
          },
        ]);
      }

      // Reset selection
      setSelectedFile(null);
      setCompressedBlob(null);
      setPreviewUrl(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

      // Refresh window/data
      router.refresh();
    } catch (err: any) {
      setError(err.message || "ছবি আপলোডে ব্যর্থ হয়েছে");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (imageId: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই ছবিটি মুছে ফেলতে চান?")) return;
    try {
      const res = await deletePropertyImageAction(imageId, propertyId);
      if (res && !res.success) {
        setError(res.error || "ছবি মোছা সম্ভব হয়নি");
        return;
      }
      setImages((prev) => prev.filter((img) => img.id !== imageId));
      setSuccess("ছবি সফলভাবে মুছে ফেলা হয়েছে");
    } catch (err: any) {
      setError(err.message || "ছবি মোছা সম্ভব হয়নি");
    }
  };

  const formatKB = (bytes: number) => {
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }
    return Math.round(bytes / 1024) + " KB";
  };

  const savingsPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;

  return (
    <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-container pb-3">
        <div>
          <h3 className="font-bold text-primary text-label-lg flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">photo_library</span>
            <span>প্রপার্টি ছবি ভল্ট (Admin Only)</span>
          </h3>
          <p className="text-xs text-on-surface-variant mt-0.5">
            সর্বোচ্চ {maxImages}টি ছবি। ব্রাউজারে স্বয়ংক্রিয় ক্যানভাস রিসাইজ (max 1600px), WebP কম্প্রেশন ও EXIF মেটাডেটা রিমুভ সক্রিয়।
          </p>
        </div>
        <span className="text-xs font-numerical-data font-bold px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
          {images.length} / {maxImages} সংরক্ষিত
        </span>
      </div>

      {error && (
        <div className="p-3 bg-error-container text-on-error-container text-xs rounded-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px]">error</span>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3 bg-secondary-fixed text-on-secondary-fixed text-xs rounded-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px]">check_circle</span>
          <span>{success}</span>
        </div>
      )}

      {/* Upload Box */}
      {images.length < maxImages && (
        <div className="p-4 border-2 border-dashed border-outline-variant rounded-xl bg-surface-container-low/50 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <label className="block text-xs font-bold text-on-surface mb-1">
                কম্পিউটার বা ডিভাইস থেকে ছবি নির্বাচন করুন (সর্বোচ্চ ৮ মেগাবাইট):
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={isCompressing || isUploading}
                className="text-xs text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-on-primary hover:file:bg-primary-container cursor-pointer"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                disabled={isUploading}
                className="px-3 py-1.5 rounded-md bg-secondary text-on-secondary text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">perm_media</span>
                <span>মিডিয়া লাইব্রেরি থেকে বাছাই করুন</span>
              </button>
              {isCompressing && (
                <span className="text-xs text-primary font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined animate-spin text-[16px]">progress_activity</span>
                  রিসাইজ ও কম্প্রেশন চলছে...
                </span>
              )}
            </div>
          </div>

          {/* Before / After Compression Badge */}
          {compressedBlob && (
            <div className="mt-3 p-3 bg-surface-container-lowest rounded-lg border border-surface-container flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {previewUrl && (
                  <div className="w-16 h-16 rounded overflow-hidden bg-surface-container flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt="Compressed Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="text-xs space-y-0.5">
                  <div className="font-semibold text-on-surface">ক্যানভাস অপটিমাইজেশন সম্পন্ন:</div>
                  <div className="text-on-surface-variant flex items-center gap-2 font-numerical-data">
                    <span>মূল সাইজ: <strong className="text-on-surface">{formatKB(originalSize)}</strong></span>
                    <span>➔</span>
                    <span>কম্প্রেসড: <strong className="text-secondary">{formatKB(compressedSize)}</strong></span>
                    {savingsPercent > 0 && (
                      <span className="px-1.5 py-0.2 rounded bg-secondary-fixed text-on-secondary-fixed font-bold text-[10px]">
                        {savingsPercent}% সাশ্রয় (EXIF অপসারিত)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleUpload}
                disabled={isUploading}
                className="px-4 py-2 bg-primary text-on-primary rounded text-xs font-bold hover:bg-primary-container transition-colors flex items-center gap-1.5 shadow-sm disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[16px]">progress_activity</span>
                    <span>আপলোড হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[16px]">cloud_upload</span>
                    <span>ভল্টে আপলোড করুন</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Gallery of Uploaded Images */}
      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-2">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative rounded-lg overflow-hidden border border-surface-container bg-surface-container-low flex flex-col"
            >
              <div className="relative aspect-video w-full bg-surface-container overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/api/admin/media/${encodeURIComponent(img.r2_key)}?w=400`}
                  alt={img.file_name || "Property Thumbnail"}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="p-2 flex items-center justify-between text-[11px] bg-surface-container-lowest">
                <span className="text-on-surface-variant font-numerical-data truncate max-w-[90px]">
                  {img.size_bytes ? formatKB(img.size_bytes) : "—"}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(img.id)}
                  title="ছবি মুছুন"
                  className="p-1 text-error hover:bg-error-container rounded transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 text-center text-xs text-on-surface-variant bg-surface-container-low rounded-lg">
          কোনো ছবি আপলোড করা হয়নি।
        </div>
      )}

      <MediaSelector
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        multiple={true}
        onSelect={async (selected: MediaItem[]) => {
          if (selected.length === 0) return;
          setIsUploading(true);
          setError(null);
          try {
            const res = await attachMediaToPropertyAction(
              propertyId,
              selected.map((s) => s.id)
            );
            if (!res.success) {
              setError(res.error || "মিডিয়া যুক্ত করা সম্ভব হয়নি");
            } else {
              setSuccess(`${res.addedCount || selected.length}টি ছবি মিডিয়া লাইব্রেরি থেকে যুক্ত হয়েছে!`);
              router.refresh();
              setImages((prev) => [
                ...prev,
                ...selected.map((s) => ({
                  id: `temp_${s.id}`,
                  r2_key: s.public_id,
                  file_name: s.filename,
                  size_bytes: s.file_size,
                })),
              ]);
            }
          } catch (err: any) {
            setError(err?.message || "মিডিয়া যুক্ত করা সম্ভব হয়নি");
          } finally {
            setIsUploading(false);
          }
        }}
      />
    </div>
  );
}

