import { getFashionThumbnail } from '@/utils/cloudinary';

export default function FashionCard({ image, description, onClick }) {
  const thumbnail = getFashionThumbnail(image);

  const handleKeyDown = (event) => {
    if (!onClick) return;

    const key = event.key || event.keyCode;

    if (key === 'Enter' || key === ' ' || key === 'Spacebar' || key === 13 || key === 32) {
      event.preventDefault();
      onClick(event);
    }
  };

  return (
    <div className='space-y-3'>
      <button
        type='button'
        className='w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none'
        onClick={onClick}
        onKeyDown={handleKeyDown}
        aria-label='Open gallery image'
      >
        <img src={thumbnail} alt='Gallery' className='h-auto w-full object-cover' loading='lazy' />
      </button>

      {description && (
        <p className='font-body text-lg leading-relaxed text-gray-700'>{description}</p>
      )}
    </div>
  );
}
