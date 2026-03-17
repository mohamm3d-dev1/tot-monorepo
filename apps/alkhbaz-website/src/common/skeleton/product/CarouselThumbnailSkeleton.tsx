export const CarouselThumbnailSkeleton = () => {
  return (
    <div className='flex flex-col lg:flex-row gap-10 animate-pulse p-6'>
      {/* RIGHT SIDE — IMAGE GALLERY */}
      <div className='flex items-center gap-4'>
        {/* Thumbnails */}
        <div className='flex flex-col gap-3'>
          <div className='w-20 h-20 bg-gray-200 rounded-md'></div>
          <div className='w-20 h-20 bg-gray-200 rounded-md'></div>
          <div className='w-20 h-20 bg-gray-200 rounded-md'></div>
        </div>
        {/* Main Image */}
        <div className='w-[350px] h-[350px] bg-gray-200 rounded-xl'></div>
      </div>

      {/* LEFT SIDE — TEXT INFO */}
      <div className='flex-1 space-y-4'>
        {/* Title */}
        <div className='h-6 w-48 bg-gray-200 rounded'></div>

        {/* Subtext */}
        <div className='h-4 w-72 bg-gray-200 rounded'></div>
        <div className='h-4 w-64 bg-gray-200 rounded'></div>

        {/* Options */}
        <div className='flex gap-3 mt-4'>
          <div className='h-10 w-20 bg-gray-200 rounded'></div>
          <div className='h-10 w-20 bg-gray-200 rounded'></div>
          <div className='h-10 w-20 bg-gray-200 rounded'></div>
        </div>

        {/* Price */}
        <div className='h-7 w-32 bg-gray-200 rounded mt-6'></div>

        {/* Quantity */}
        <div className='flex items-center gap-3 mt-4'>
          <div className='h-10 w-10 bg-gray-200 rounded'></div>
          <div className='h-10 w-10 bg-gray-200 rounded'></div>
        </div>

        {/* Buttons */}
        <div className='flex gap-4 mt-6'>
          <div className='h-12 flex-1 bg-gray-200 rounded'></div>
          <div className='h-12 flex-1 bg-gray-200 rounded'></div>
        </div>
      </div>
    </div>
  );
};
