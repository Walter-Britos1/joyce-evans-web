// src/components/skeletons/SkeletonHome.jsx
export default function SkeletonHome({ count = 3 }) {
  return (
    <div className='w-full flex justify-center py-10'>
      <div className='w-[90%] max-w-[1600px] grid md:grid-cols-3 gap-12 xl:gap-20'>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className='flex flex-col items-center md:items-start animate-pulse'>
            <div className='w-full max-w-[450px] flex flex-col'>
              {/* IMAGE */}
              <div className='w-full h-[450px] bg-gray-200 shadow' />

              {/* TITLE */}
              <div className='h-6 w-2/3 bg-gray-200 mt-6 rounded' />

              {/* DESCRIPTION */}
              <div className='mt-3 space-y-2'>
                <div className='h-4 w-full bg-gray-200 rounded' />
                <div className='h-4 w-11/12 bg-gray-200 rounded' />
                <div className='h-4 w-4/5 bg-gray-200 rounded' />
              </div>

              {/* BUTTON */}
              <div className='mt-6 h-10 w-32 bg-gray-200 rounded' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
