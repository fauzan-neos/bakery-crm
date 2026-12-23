'use client';

import Image from 'next/image';
import { useEffect, useState, type ChangeEvent } from 'react';
import FieldError from './field-error';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 2 * 1024 * 1024;
const FALLBACK_IMAGE = '/placeholders/image-placeholder.svg';

interface ImageUploadProps {
  name: string;
  label: string;
  helperText?: string;
  invalidTypeMessage: string;
  maxSizeMessage: string;
  defaultImageUrl?: string | null;
  errors?: string[];
}

export default function ImageUpload({
  name,
  label,
  helperText,
  invalidTypeMessage,
  maxSizeMessage,
  defaultImageUrl,
  errors,
}: ImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string>(
    defaultImageUrl || FALLBACK_IMAGE,
  );
  const [clientError, setClientError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setClientError(null);

    if (!file) {
      setPreviewUrl(defaultImageUrl || FALLBACK_IMAGE);
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setClientError(invalidTypeMessage);
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setClientError(maxSizeMessage);
      e.target.value = '';
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));
  };

  const combinedErrors = clientError
    ? [clientError, ...(errors ?? [])]
    : errors;

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-[#1C1410]"
      >
        {label}
      </label>

      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E7DFD5] bg-[#F3EDE4]">
          <Image
            src={previewUrl}
            alt={label}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="flex-1">
          <input
            id={name}
            name={name}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            className="block w-full text-xs text-[#6B5B50] file:mr-3 file:rounded-lg file:border file:border-[#E7DFD5] file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#1C1410] hover:file:bg-[#F3EDE4]"
          />
          {helperText && (
            <p className="mt-1 text-xs text-[#6B5B50]">{helperText}</p>
          )}
        </div>
      </div>

      <FieldError id={`${name}-error`} errors={combinedErrors} />
    </div>
  );
}
