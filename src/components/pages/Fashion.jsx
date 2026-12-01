import { useState } from 'react';
import { useFashionPublic } from '@/hooks/useFashion';
import { useTranslation } from 'react-i18next';
import FashionCard from '@/components/layoud/FashionCard';
import SkeletonFashion from '@/components/skeletons/SkeletonFashion';
import Lightbox from '@/components/layoud/Lightbox';

export default function Fashion() {
  const { t } = useTranslation();

  const { fashion, loading, error } = useFashionPublic();

  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (loading) return <SkeletonFashion />;

  if (error) {
    return <p className='p-8 text-red-500'>{error}</p>;
  }

  const images = fashion.map((item) => item.image);

  return (
    <div className='bg-white p-8'>
      <div className='mx-auto w-[90%]'>
        <h1 className='page-title mb-8 text-3xl md:text-4xl'>{t('FASHION')}</h1>

        <div
          className='
            grid
            grid-cols-1
            place-items-center
            gap-4
            md:grid-cols-3
            md:gap-6
          '
        >
          {fashion.map((item, index) => (
            <FashionCard key={item.id} image={item.image} onClick={() => setLightboxIndex(index)} />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          setIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
