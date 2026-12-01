export default function SkeletonWorkshopDetails() {
  return (
    <section className='mx-auto max-w-5xl px-6 py-16 space-y-12 animate-pulse'>
      {/* Header */}
      <div className='space-y-4'>
        <div className='h-4 w-32 bg-gray-200 rounded' />
        <div className='h-8 w-2/3 bg-gray-200 rounded' />
        <div className='h-4 w-1/2 bg-gray-200 rounded' />
      </div>

      {/* Imagen / Video */}
      <div className='h-[420px] w-full bg-gray-200 rounded' />

      {/* Contenido */}
      <div className='grid grid-cols-1 gap-12 md:grid-cols-3'>
        {/* Texto */}
        <div className='md:col-span-2 space-y-6'>
          <div className='space-y-2'>
            <div className='h-4 w-full bg-gray-200 rounded' />
            <div className='h-4 w-full bg-gray-200 rounded' />
            <div className='h-4 w-5/6 bg-gray-200 rounded' />
            <div className='h-4 w-2/3 bg-gray-200 rounded' />
          </div>

          <div className='space-y-2'>
            <div className='h-5 w-32 bg-gray-200 rounded' />
            <div className='h-4 w-1/2 bg-gray-200 rounded' />
            <div className='h-4 w-2/3 bg-gray-200 rounded' />
            <div className='h-4 w-1/3 bg-gray-200 rounded' />
          </div>
        </div>

        {/* Sidebar */}
        <aside className='border p-6 space-y-6 h-fit'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='space-y-2'>
              <div className='h-3 w-24 bg-gray-200 rounded' />
              <div className='h-4 w-full bg-gray-200 rounded' />
            </div>
          ))}

          <div className='h-12 w-full bg-gray-300 rounded' />
        </aside>
      </div>
    </section>
  );
}
