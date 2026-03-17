'use client';
import React, { memo } from 'react';

export interface InfoItem {
  label: {
    text: React.ReactNode;
    className?: string;
  };
  value: {
    text: React.ReactNode;
    className?: string;
  };
  wrapperClassName?: string;
}

export interface InfoListProps {
  items: InfoItem[];
  containerClassName?: string;
}

const InfoListComp = ({ items, containerClassName = '' }: InfoListProps) => {
  return (
    <div className={`${containerClassName}`}>
      {items.map((item, index) => (
        <div key={index} className={`${item.wrapperClassName || ''}`}>
          <p className={`${item.label.className || ''}`}>{item.label.text}</p>
          <p className={`${item.value.className || ''}`}>{item.value.text}</p>
        </div>
      ))}
    </div>
  );
};

export const InfoList = memo(InfoListComp);
