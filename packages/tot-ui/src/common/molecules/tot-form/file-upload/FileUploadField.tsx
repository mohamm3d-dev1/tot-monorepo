'use client';

import type React from 'react';
import { useField } from 'formik';
import type { LucideIcon } from 'lucide-react';
import { FileUploader } from './FileUpload';

interface FormikFileUploaderProps {
  name: string;
  icon?: LucideIcon | string;
  text?: string;
  accept?: Record<string, string[]>;
  maxSize?: number;
  multiple?: boolean;
}

export const FileUploadField = ({ name, icon, text, accept, maxSize, multiple = false }: FormikFileUploaderProps) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (files: File[] | null) => {
    helpers.setValue(files);
    helpers.setTouched(true);
  };

  return (
    <div className="space-y-2">
      <FileUploader
        icon={icon}
        text={text}
        onChange={handleChange}
        value={field.value}
        accept={accept}
        maxSize={maxSize}
        multiple={multiple}
      />
      {meta.touched && meta.error ? <div className="text-sm text-red-500">{meta.error}</div> : null}
    </div>
  );
};
