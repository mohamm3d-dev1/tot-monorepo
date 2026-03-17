"use client";

import React, { useEffect } from "react";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { getFileIcon } from "./helpers";
import { UploadIcon } from "lucide-react";
import { IconProvider } from "../../../../common";

interface FilePreview {
  url: string;
  type: string;
  name: string;
  isImage: boolean;
}

interface FileUploaderProps {
  icon?: LucideIcon | string;
  text?: string;
  onChange?: (files: File[] | null) => void;
  value?: File[] | null;
  accept?: Record<string, string[]>;
  maxSize?: number;
  multiple?: boolean;
  removeAll?: string;
}

export const FileUploader = ({
  icon = UploadIcon,
  text,
  onChange,
  removeAll,
  value,
  accept = {
    "image/*": [],
    "application/pdf": [],
    "application/msword": [],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      [],
    "application/vnd.ms-excel": [],
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [],
    "text/plain": [],
    "application/zip": [],
    "application/x-zip-compressed": [],
  },
  maxSize = 10485760,
  multiple = false,
}: FileUploaderProps) => {
  const [previews, setPreviews] = useState<FilePreview[]>([]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles?.length) {
        onChange?.(acceptedFiles);

        // Create previews
        const newPreviews = acceptedFiles.map((file) => {
          const isImage = file.type.startsWith("image/");

          if (isImage) {
            return new Promise<FilePreview>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => {
                resolve({
                  url: reader.result as string,
                  type: file.type,
                  name: file.name,
                  isImage: true,
                });
              };
              reader.readAsDataURL(file);
            });
          } else {
            // For non-image files, just return file info without preview URL
            return Promise.resolve({
              url: "",
              type: file.type,
              name: file.name,
              isImage: false,
            });
          }
        });

        Promise.all(newPreviews).then((results) => {
          setPreviews(results);
        });
      }
    },
    [onChange]
  );

  useEffect(() => {
    if (!value) {
      setPreviews([]);
      return;
    }

    // Handle URL string (edit mode)
    if (typeof value === "string") {
      const fileExtension =
        (value as string).split(".").pop()?.toLowerCase() || "";
      const isImage = ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(
        fileExtension
      );

      setPreviews([
        {
          url: value,
          type: isImage ? `image/${fileExtension}` : "application/octet-stream",
          name: (value as string).split("/").pop() || "file",
          isImage: isImage,
        },
      ]);
      return;
    }

    // Handle File[] array (new uploads)
    if (Array.isArray(value)) {
      const newPreviews = value.map((file) => {
        const isImage = file.type.startsWith("image/");

        if (isImage) {
          return new Promise<FilePreview>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              resolve({
                url: reader.result as string,
                type: file.type,
                name: file.name,
                isImage: true,
              });
            };
            reader.readAsDataURL(file);
          });
        } else {
          return Promise.resolve({
            url: "",
            type: file.type,
            name: file.name,
            isImage: false,
          });
        }
      });

      Promise.all(newPreviews).then((results) => {
        setPreviews(results);
      });
    }
  }, [value]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple,
  });

  const removeFile = (index: number) => (e: React.MouseEvent) => {
    e.stopPropagation();

    const newPreviews = [...previews];
    newPreviews.splice(index, 1);
    setPreviews(newPreviews);

    if (value) {
      const newFiles = [...value];
      newFiles.splice(index, 1);
      onChange?.(newFiles.length ? newFiles : null);
    }
  };

  const removeAllFiles = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviews([]);
    onChange?.(null);
  };

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors flex flex-col items-center justify-center ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <input {...getInputProps()} />
        <div className="w-12 h-12 rounded-md border border-gray-300 flex items-center justify-center text-gray-500">
          <IconProvider icon={icon} className="w-6 h-6" />
        </div>
        {text && <p className="mt-2 text-sm text-gray-500">{text}</p>}
      </div>

      {previews.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {previews.map((preview, index) => (
              <div key={index} className="relative">
                <div className="relative h-16 w-16 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                  {preview.isImage ? (
                    <Image
                      src={preview.url || "/placeholder.svg"}
                      alt={`Preview ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center p-1">
                      {React.createElement(getFileIcon(preview.type), {
                        className: "w-6 h-6 text-gray-500",
                      })}
                      <span className="text-[8px] text-gray-500 mt-1 truncate w-full text-center">
                        {preview.name.length > 10
                          ? preview.name.substring(0, 7) + "..."
                          : preview.name}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={removeFile(index)}
                  className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-md cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            ))}
          </div>
          {previews.length > 1 && (
            <button
              type="button"
              onClick={removeAllFiles}
              className="text-xs text-red-500 hover:text-red-700 cursor-pointer z"
            >
              {removeAll}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
