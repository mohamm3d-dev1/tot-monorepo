'use client';
import React, { useCallback, useRef, useState } from 'react';
import { useFormikContext } from 'formik';

import { Image } from '@tot/ui';

type Props = {
  name: string;
  maxSizeMB?: number;
  accept?: string;
  placeholder?: string;
  hint?: string;
};

export const UploadFile: React.FC<Props> = ({
  name,
  maxSizeMB = 5,
  accept = 'image/*',
  placeholder = 'حمل الصورة المطلوبة',
  hint = 'بحد أقصى 5 ميجا بايت',
}) => {
  const { setFieldValue } = useFormikContext<any>();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSelectFile = useCallback(
    async (file?: File | null) => {
      setError(null);
      if (!file) {
        setPreview(null);
        setFieldValue(name, null);
        return;
      }

      if (!file.type.startsWith('image/')) {
        setError('الرجاء رفع صورة فقط');
        return;
      }

      const maxBytes = maxSizeMB * 1024 * 1024;
      if (file.size > maxBytes) {
        setError(`حجم الملف أكبر من ${maxSizeMB} ميجا`);
        return;
      }

      // create preview
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(String(reader.result || ''));
      };
      reader.readAsDataURL(file);

      // set in formik value as File
      setFieldValue(name, file);
    },
    [maxSizeMB, name, setFieldValue],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    onSelectFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0] ?? null;
    onSelectFile(f);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className='w-full col-span-6'>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className='w-full rounded-xl border border-dashed border-gray/20 bg-white px-6 py-10 flex flex-col items-center justify-center gap-2'
        role='button'
        onClick={() => inputRef.current?.click()}
      >
        <div className='flex items-center gap-3'>
          <Image src='/images/upload.png' alt='upload' width={45} height={45} className='' />
          <div className='text-center'>
            <div className='text-sm font-semibold text-gray-700'>{placeholder}</div>
            <div className='text-xs text-gray-400'>{hint}</div>
          </div>
        </div>

        {preview ? (
          <img src={preview} alt='preview' className='mt-4 max-h-40 object-contain rounded' />
        ) : (
          <></>
        )}

        {error && <div className='mt-3 text-xs text-danger'>{error}</div>}
        <input
          ref={inputRef}
          type='file'
          accept='image/*'
          onChange={handleChange}
          className='hidden'
        />
      </div>
    </div>
  );
};
