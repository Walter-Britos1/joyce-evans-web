import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getFashionFullscreen } from '@/utils/cloudinary';

export default function Lightbox({ images, index, setIndex, onClose }) {
  const image = images[index];

  const prevImage = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') nextImage();
      if (event.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKey);

    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div
      className='fixed inset-0 bg-black/95 flex items-center justify-center z-50'
      onClick={onClose}
    >
      {/* CLOSE BUTTON */}
      <button className='absolute top-6 right-6 text-white hover:opacity-70' onClick={onClose}>
        <X size={32} />
      </button>

      {/* PREV BUTTON */}
      <button
        className='absolute left-6 text-white hover:opacity-70'
        onClick={(event) => {
          event.stopPropagation();
          prevImage();
        }}
      >
        <ChevronLeft size={48} />
      </button>

      {/* IMAGE */}
      <img
        src={getFashionFullscreen(image)}
        alt='Fashion'
        className='w-full h-full object-contain'
        onClick={(event) => event.stopPropagation()}
      />

      {/* NEXT BUTTON */}
      <button
        className='absolute right-6 text-white hover:opacity-70'
        onClick={(event) => {
          event.stopPropagation();
          nextImage();
        }}
      >
        <ChevronRight size={48} />
      </button>
    </div>
  );
}
