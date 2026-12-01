export default function SkeletonPress() {
  return (
    <div className='bg-white p-8 animate-pulse'>
      <div className='w-[90%] mx-auto'>
        <div className='h-10 w-40 bg-gray-200 mb-8' />

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 place-items-center'>
          {[...Array(4)].map((_, i) => (
            <div key={i} className='space-y-3 w-full max-w-[520px]'>
              <div className='w-full aspect-[4/3] bg-gray-200' />
              <div className='h-4 bg-gray-200 w-full' />
              <div className='h-4 bg-gray-200 w-5/6' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
