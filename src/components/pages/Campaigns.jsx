import { useState } from 'react';
import { useCampaingPublic } from '@/hooks/useCampaign';
import { useTranslation } from 'react-i18next';
import { getImageStyle } from '@/utils/campaignLayout';
import SkeletonCampaign from '@/components/skeletons/SkeletonCampaign';
import Lightbox from '@/components/layoud/Lightbox';

export default function Campaigns() {
  const { t } = useTranslation();

  const { images, rows, loading, error } = useCampaingPublic();

  const [currentIndex, setCurrentIndex] = useState(null);

  if (loading) return <SkeletonCampaign />;

  if (error) {
    return <p className='p-8 text-red-500'>{error}</p>;
  }

  return (
    <div className='bg-white p-8'>
      <div className='mx-auto w-[90%]'>
        <h1 className='page-title mb-8 text-3xl md:text-4xl'>{t('CAMPAIGNS')}</h1>

        <div className='space-y-2 md:space-y-3'>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className='flex items-start gap-2 md:gap-3'>
              {row.map((item) => (
                <CampaignImage
                  key={item.id}
                  image={item.image}
                  style={getImageStyle(item.ratio)}
                  onClick={() => setCurrentIndex(item.index)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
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

/* ===================== */
/* SUB COMPONENT */
/* ===================== */
function CampaignImage({ image, style, onClick }) {
  return (
    <button
      type='button'
      className='block min-w-0 cursor-pointer overflow-hidden'
      style={style}
      onClick={onClick}
    >
      <img src={image} alt='Campaign' className='block h-full w-full object-cover' loading='lazy' />
    </button>
  );
}
