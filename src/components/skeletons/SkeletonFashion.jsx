export default function SkeletonFashion() {
  return (
    <div className='bg-white p-8 animate-pulse'>
      <div className='w-[90%] mx-auto'>
        {/* Título */}
        <div className='h-10 w-40 bg-gray-200 mb-8' />

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>
          {/* Columna 1 */}
          <div className='space-y-6'>
            <div className='w-full h-[260px] bg-gray-200' />
            <div className='w-full h-[260px] bg-gray-200' />
          </div>

          {/* Columna 2 */}
          <div className='space-y-6'>
            <div className='w-full h-[260px] bg-gray-200' />
            <div className='w-full h-[260px] bg-gray-200' />
          </div>

          {/* Columna 3 */}
          <div className='space-y-6'>
            <div className='w-full h-[520px] bg-gray-200' />
          </div>
        </div>
      </div>
    </div>
  );
}
