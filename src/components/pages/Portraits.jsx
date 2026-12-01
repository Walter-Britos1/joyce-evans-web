import { useState } from 'react';
import { usePortraitsPublic } from '@/hooks/usePortraits';
import { useTranslation } from 'react-i18next';
import { cleanDescription } from '@/utils/cleanDescription';
import FashionCard from '@/components/layoud/FashionCard';
import Lightbox from '@/components/layoud/Lightbox';
import SkeletonFashion from '@/components/skeletons/SkeletonFashion';

export default function Portraits() {
  const { t } = useTranslation();

  const { portraits, loading, error } = usePortraitsPublic();

  const [currentIndex, setCurrentIndex] = useState(null);

  if (loading) return <SkeletonFashion />;

  if (error) {
    return <p className='p-8 text-red-500'>{error}</p>;
  }

  const images = portraits.map((item) => item.image);

  return (
    <div className='bg-white p-8'>
      <div className='mx-auto w-[90%]'>
        <h1 className='page-title mb-8 text-3xl md:text-4xl'>{t('PORTRAITS')}</h1>

        <div className='grid grid-cols-1 place-items-center gap-4 md:grid-cols-3 md:gap-6'>
          {portraits.map((item, index) => (
            <FashionCard
              key={item.id}
              image={item.image}
              description={cleanDescription(item.description)}
              className='w-full'
              onClick={() => {
                setCurrentIndex(index);
              }}
            />
          ))}
        </div>
      </div>

      {currentIndex !== null && (
        <Lightbox
          images={images}
          index={currentIndex}
          setIndex={setCurrentIndex}
          onClose={() => setCurrentIndex(null)}
        />
      )}
    </div>
  );
}
