import { useHomePublic } from '@/hooks/useHome';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import SkeletonHome from '@/components/skeletons/skeletonHome';

export default function Home() {
  const { t } = useTranslation();

  const { home, loading, error } = useHomePublic();

  const { lang } = useLanguage();

  if (loading) {
    return <SkeletonHome count={3} />;
  }

  if (error) {
    return <div className='py-20 text-center text-red-500'>{error}</div>;
  }

  const normalizedHome = home.map((item) => normalizeByLang(item, lang));

  return (
    <div className='w-full flex justify-center py-10'>
      <div className='w-[90%] max-w-[1600px] grid md:grid-cols-3 gap-12 xl:gap-16'>
        {normalizedHome.map((item) => (
          <div key={item.id} className='flex flex-col items-center md:items-start'>
            <div className='w-full flex flex-col'>
              <img
                src={item.image}
                alt={item.title}
                loading='lazy'
                decoding='async'
                className='w-full aspect-[4/5] object-cover shadow'
              />

              <h3 className='page-title font-medium text-2xl leading-[1.05] mt-6'>{item.title}</h3>

              <div
                className='font-body text-base md:text-lg leading-relaxed text-neutral-800 mt-3'
                dangerouslySetInnerHTML={{ __html: item.description }}
              />

              <button
                onClick={() => (window.location.href = item.link)}
                className='font-subheading text-sm font-medium tracking-wide uppercase mt-6 bg-[#E4215D] text-white px-5 py-2 hover:bg-pink-700 transition w-fit cursor-pointer'
              >
                {t('View more')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
