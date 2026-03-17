'use client';
import React from 'react';

export const OrderReviewSummary = ({
  items,
}: {
  items: Array<{
    text: React.ReactNode;
    price: string;
    className?: string;
  }>;
}) => {
  return (
    <div className='flex flex-col gap-4 mt-4'>
      {items.map((item, index) => (
        <div key={index} className={`flex justify-between items-center ${item.className}`}>
          <p>{item.text}</p>
          <p>{item.price}</p>
        </div>
      ))}
    </div>
  );
};
