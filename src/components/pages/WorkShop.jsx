import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useWorkshops } from '@/hooks/useWorkshops';
import { useTranslation } from 'react-i18next';
import WorkShopCard from '@/components/layoud/WorkShopCard';
import SkeletonWorkshops from '@/components/skeletons/SkeletonWorkshops';

export default function WorkShop() {
  const { t } = useTranslation();

  const { workshops, loading, error } = useWorkshops();

  const { lang } = useLanguage();

  if (loading) {
    return <SkeletonWorkshops count={4} />;
  }

  if (error) {
    return <div className='py-20 text-center text-red-500'>{error}</div>;
  }

  const normalizedWorkshops = workshops.map((item) => normalizeByLang(item, lang));

  if (normalizedWorkshops.length === 0) {
    return (
      <section className='mx-auto max-w-7xl px-6 py-16'>
        <h1 className='page-title mb-12 text-3xl md:text-4xl'>{t('WORKSHOPS')}</h1>

        <p className='font-body text-base text-neutral-600 md:text-lg'>
          {t('There are no workshops available.')}
        </p>
      </section>
    );
  }

  return (
    <section className='mx-auto max-w-7xl px-6 py-16'>
      <h2 className='page-title mb-12 text-3xl md:text-4xl'>{t('WORKSHOPS')}</h2>

      <div
        className='
          grid
          grid-cols-1
          gap-10
          md:grid-cols-2
          lg:gap-16
        '
      >
        {normalizedWorkshops.map((workshop) => (
          <WorkShopCard key={workshop.id} workshop={workshop} />
        ))}
      </div>
    </section>
  );
}
