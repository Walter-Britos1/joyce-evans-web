import { useState } from 'react';

export default function Carousel({ media }) {
  const [current, setCurrent] = useState(0);

  if (!media || media.length === 0) return null;

  const prev = () => {
    setCurrent((current - 1 + media.length) % media.length);
  };

  const next = () => {
    setCurrent((current + 1) % media.length);
  };

  const item = media[current];

  return (
    <div className='relative overflow-hidden'>
      {/* Media */}
      {item.type === 'video' ? (
        <video src={item.src} controls className='h-[420px] w-full bg-black object-contain'>
          <track kind='captions' />
        </video>
      ) : (
        <img src={item.src} alt='' className='h-[480px] w-full object-contain object-center' />
      )}

      {/* Controls */}
      {media.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label='Imagen anterior'
            className='absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-1 text-2xl shadow transition hover:bg-white'
          >
            ‹
          </button>

          <button
            onClick={next}
            aria-label='Imagen siguiente'
            className='absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-1 text-2xl shadow transition hover:bg-white'
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}
