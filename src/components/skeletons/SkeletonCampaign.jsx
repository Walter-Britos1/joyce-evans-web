export default function SkeletonCampaign() {
  return (
    <div className='w-[90%] mx-auto p-8 animate-pulse'>
      {/* TITLE */}
      <div className='h-10 w-64 bg-gray-200 rounded mb-8' />

      <div className='space-y-6'>
        {/* 1 - FULL */}
        <div className='w-full h-64 md:h-80 bg-gray-200 rounded-xl' />

        {/* 2 + 3 */}
        <div className='grid grid-cols-2 gap-4 md:gap-6'>
          <div className='w-full h-48 md:h-64 bg-gray-200 rounded-xl' />
          <div className='w-full h-48 md:h-64 bg-gray-200 rounded-xl' />
        </div>

        {/* 4 - FULL */}
        <div className='w-full h-64 md:h-80 bg-gray-200 rounded-xl' />
      </div>
    </div>
  );
}
