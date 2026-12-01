export default function SkeletonAbout() {
  return (
    <div className='bg-white p-8 animate-pulse'>
      <div className='w-[90%] mx-auto'>
        {/* Top Section */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-24 mb-20'>
          {/* Image */}
          <div className='bg-gray-200 w-full h-[400px] md:h-full min-h-[400px] md:order-2' />

          {/* Text */}
          <div className='flex flex-col gap-6 md:order-1'>
            <div className='h-8 w-3/4 bg-gray-200 rounded' />

            <div className='space-y-3'>
              <div className='h-4 w-full bg-gray-200 rounded' />
              <div className='h-4 w-11/12 bg-gray-200 rounded' />
              <div className='h-4 w-10/12 bg-gray-200 rounded' />
            </div>

            <div className='space-y-3'>
              <div className='h-4 w-full bg-gray-200 rounded' />
              <div className='h-4 w-11/12 bg-gray-200 rounded' />
              <div className='h-4 w-9/12 bg-gray-200 rounded' />
            </div>

            <div className='h-4 w-1/3 bg-gray-200 rounded mt-4' />
          </div>
        </div>

        {/* Bottom Section */}
        <div className='text-center'>
          <div className='h-8 w-1/3 mx-auto bg-gray-200 rounded mb-4' />
          <div className='h-4 w-1/2 mx-auto bg-gray-200 rounded mb-6' />
          <div className='h-12 w-40 mx-auto bg-gray-200 rounded' />
        </div>
      </div>
    </div>
  );
}
