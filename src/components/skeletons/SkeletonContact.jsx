export default function SkeletonContact() {
  return (
    <div className='w-full min-h-screen flex items-center justify-center p-6'>
      <section className='grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl animate-pulse'>
        {/* Title - mobile */}
        <div className='h-6 w-40 bg-gray-300 md:hidden rounded' />

        {/* Buttons - mobile */}
        <div className='flex gap-4 md:hidden'>
          <div className='h-10 flex-1 bg-gray-300 rounded' />
          <div className='h-10 flex-1 bg-gray-300 rounded' />
        </div>

        {/* Image - desktop */}
        <div className='hidden md:block w-full h-[500px] bg-gray-300 rounded' />

        {/* Right form */}
        <div className='flex flex-col gap-6'>
          {/* Title - desktop */}
          <div className='hidden md:block h-6 w-40 bg-gray-300 rounded' />

          {/* Email */}
          <div className='flex flex-col gap-2'>
            <div className='h-4 w-24 bg-gray-300 rounded' />
            <div className='h-10 w-full bg-gray-200 rounded' />
            <div className='h-4 w-40 bg-gray-300 rounded' />
          </div>

          {/* Name */}
          <div className='flex flex-col gap-2'>
            <div className='h-4 w-24 bg-gray-300 rounded' />
            <div className='grid grid-cols-2 gap-3'>
              <div className='h-10 bg-gray-200 rounded' />
              <div className='h-10 bg-gray-200 rounded' />
            </div>
          </div>

          {/* Phone */}
          <div className='flex flex-col gap-2'>
            <div className='h-4 w-32 bg-gray-300 rounded' />
            <div className='h-10 w-full bg-gray-200 rounded' />
          </div>

          {/* Message */}
          <div className='flex flex-col gap-2'>
            <div className='h-4 w-28 bg-gray-300 rounded' />
            <div className='h-28 w-full bg-gray-200 rounded' />
          </div>

          {/* Submit */}
          <div className='h-10 w-32 bg-gray-300 rounded' />

          {/* Buttons - desktop */}
          <div className='hidden md:flex gap-4 mt-2'>
            <div className='h-10 flex-1 bg-gray-300 rounded' />
            <div className='h-10 flex-1 bg-gray-300 rounded' />
          </div>
        </div>

        {/* Image - mobile */}
        <div className='md:hidden w-full h-[500px] bg-gray-300 rounded' />
      </section>
    </div>
  );
}
