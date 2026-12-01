export default function SkeletonMenu() {
  return (
    <>
      {/* ===================== DESKTOP ===================== */}
      <nav className='hidden md:block w-full py-4'>
        <div className='flex flex-col items-center'>
          {/* LOGO */}
          <div className='w-32 h-32 bg-gray-200 animate-pulse rounded-full mb-4' />

          {/* LANGUAGE SWITCH */}
          <div className='flex gap-4 mb-8'>
            <div className='h-4 w-6 bg-gray-200 animate-pulse rounded' />
            <div className='h-4 w-6 bg-gray-200 animate-pulse rounded' />
          </div>

          {/* LINKS */}
          <div className='grid grid-cols-3 gap-x-10 gap-y-4 text-xl text-center'>
            <div className='h-5 w-24 bg-gray-200 animate-pulse rounded mx-auto' />
            <div className='h-5 w-24 bg-gray-200 animate-pulse rounded mx-auto' />
            <div className='h-5 w-24 bg-gray-200 animate-pulse rounded mx-auto' />

            <div className='col-span-3 flex justify-center gap-x-10'>
              <div className='h-5 w-24 bg-gray-200 animate-pulse rounded' />
              <div className='h-5 w-24 bg-gray-200 animate-pulse rounded' />
              <div className='h-5 w-24 bg-gray-200 animate-pulse rounded' />
            </div>
          </div>
        </div>
      </nav>

      {/* ===================== MOBILE ===================== */}
      <div className='md:hidden'>
        <header className='fixed top-0 left-0 right-0 bg-white z-50 px-6 py-4 flex justify-between items-center shadow-sm'>
          <div className='w-6 h-6 bg-gray-200 animate-pulse rounded' />
          <div className='absolute left-1/2 -translate-x-1/2 h-16 w-32 bg-gray-200 animate-pulse rounded' />
          <div className='w-10' />
        </header>
        <div className='h-20' />
      </div>
    </>
  );
}
