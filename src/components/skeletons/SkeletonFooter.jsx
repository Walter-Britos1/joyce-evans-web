export default function SkeletonFooter() {
  return (
    <footer className='w-full bg-[#f5f5f5] border-t border-black py-16'>
      <div className='w-[90%] max-w-[1400px] mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 w-full text-center gap-12'>
          {/* WORKSHOPS SKELETON */}
          <div>
            <div className='h-6 bg-gray-300 animate-pulse mb-3 w-32 mx-auto'></div>
            <div className='flex flex-col gap-2 items-center'>
              <div className='h-4 bg-gray-200 animate-pulse w-40'></div>
              <div className='h-4 bg-gray-200 animate-pulse w-36'></div>
            </div>
          </div>

          {/* PORTFOLIO SKELETON */}
          <div>
            <div className='h-6 bg-gray-300 animate-pulse mb-3 w-32 mx-auto'></div>
            <div className='flex flex-col gap-2 items-center'>
              <div className='h-4 bg-gray-200 animate-pulse w-28'></div>
              <div className='h-4 bg-gray-200 animate-pulse w-32'></div>
              <div className='h-4 bg-gray-200 animate-pulse w-36'></div>
            </div>
          </div>

          {/* CONTACT SKELETON */}
          <div>
            <div className='h-6 bg-gray-300 animate-pulse mb-3 w-32 mx-auto'></div>
            <div className='flex flex-col gap-2 items-center'>
              <div className='h-4 bg-gray-200 animate-pulse w-48'></div>
              <div className='h-4 bg-gray-200 animate-pulse w-24'></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
