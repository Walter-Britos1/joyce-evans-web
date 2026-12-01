export default function SkeletonWorkshops({ count = 4 }) {
  return (
    <section className='mx-auto max-w-7xl px-6 py-16'>
      <h2 className='mb-12 text-4xl font-bold uppercase tracking-wider'>Workshops</h2>

      <div
        className='
          grid
          grid-cols-1
          gap-10
          md:grid-cols-2
          lg:gap-16
        '
      >
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className='
              animate-pulse
              flex
              flex-col
              overflow-hidden
              border
              border-black/10
            '
          >
            {/* Imagen */}
            <div className='relative h-48 bg-gray-200'>
              <div className='absolute left-4 top-4 h-6 w-24 bg-gray-300 rounded' />
            </div>

            {/* Contenido */}
            <div className='flex flex-col gap-3 p-5'>
              <div className='h-5 w-3/4 bg-gray-200 rounded' />
              <div className='h-4 w-1/2 bg-gray-200 rounded' />
              <div className='h-4 w-1/3 bg-gray-200 rounded' />

              <div className='mt-2 h-4 w-32 bg-gray-200 rounded' />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
