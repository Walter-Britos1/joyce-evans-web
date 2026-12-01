import { useState } from 'react';
import { usePressPublic } from '@/hooks/usePress';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import { cleanDescription } from '@/utils/cleanDescription';
import Lightbox from '@/components/layoud/Lightbox';
import SkeletonPress from '@/components/skeletons/SkeletonPress';

export default function Press() {
  const { t } = useTranslation();

  const { press, loading, error } = usePressPublic();

  const { lang } = useLanguage();

  const [index, setIndex] = useState(null);

  if (loading) return <SkeletonPress />;

  if (error) {
    return <p className='p-8 text-red-500'>{error}</p>;
  }

  const normalizedPress = press.map((item) => normalizeByLang(item, lang));

  const images = normalizedPress.map((item) => item.image);

  return (
    <div className='bg-white p-8'>
      <div className='mx-auto w-[90%]'>
        <h1 className='page-title mb-8 text-3xl md:text-4xl'>{t('PRESS')}</h1>

        <div
          className='
            grid
            grid-cols-1
            place-items-center
            gap-6
            md:grid-cols-2
          '
        >
          {normalizedPress.map((item, i) => (
            <div key={item.id} className='w-full max-w-[700px] space-y-4'>
              <button
                type='button'
                className='block w-full cursor-pointer'
                onClick={() => setIndex(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setIndex(i);
                  }
                }}
                aria-label={`Open press image ${i + 1}`}
              >
                <img
                  src={item.image}
                  alt='Press'
                  className='aspect-4/3 w-full object-contain'
                  loading='lazy'
                />
              </button>

              <p className='font-body text-lg leading-relaxed text-gray-700 md:text-xl'>
                {cleanDescription(item.description)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          setIndex={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </div>
  );
}
