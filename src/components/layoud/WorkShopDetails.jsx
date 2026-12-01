import { useParams, Link } from 'react-router-dom';
import { useWorkshops } from '@/hooks/useWorkshops';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import Carousel from '@/components/layoud/Carousel';
import SkeletonWorkshopDetails from '@/components/skeletons/SkeletonWorkshopDetails';

export default function WorkShopDetails() {
  const { t } = useTranslation();

  const { slug } = useParams();

  const { lang } = useLanguage();

  const { workshops, loading, error } = useWorkshops();

  if (loading) return <SkeletonWorkshopDetails />;

  if (error) {
    return (
      <div className='mx-auto max-w-4xl p-10 text-center'>
        <h2 className='font-heading text-2xl leading-[1.05] font-bold tracking-tight uppercase'>
          Error cargando workshop
        </h2>

        <Link
          to='/workshops'
          className='font-subheading mt-4 inline-block text-sm font-medium tracking-wide text-[#E4215D] uppercase'
        >
          {t('Back to workshops')}
        </Link>
      </div>
    );
  }

  const workshop = workshops.find((w) => w.slug === slug);

  if (!workshop) {
    return (
      <div className='mx-auto max-w-4xl p-10 text-center'>
        <h2 className='font-heading text-2xl leading-[1.05] font-bold tracking-tight uppercase'>
          Workshop no encontrado
        </h2>

        <Link
          to='/workshops'
          className='font-subheading mt-4 inline-block text-sm font-medium tracking-wide text-[#E4215D] uppercase'
        >
          {t('Back to workshops')}
        </Link>
      </div>
    );
  }

  const w = normalizeByLang(workshop, lang);

  const {
    name,
    images,
    city,
    country,
    date,
    status,
    price,
    currency,
    description,
    audience,
    duration,
    spots,
    includes,
    video_url,
  } = w;

  // Evita espacios sobrantes antes de la coma y comas colgando si falta un dato
  const location = [city, country]
    .map((s) => s?.trim())
    .filter(Boolean)
    .join(', ');

  const locationAndDate = [location, date?.trim() || t('Soon')].filter(Boolean).join(' · ');

  // Media para el carrusel
  const media = [
    ...(video_url ? [{ type: 'video', src: video_url }] : []),

    ...(images?.map((img) => ({
      type: 'image',
      src: img,
    })) || []),
  ];

  const statusCopy = {
    available: t('Reserve a place'),
    soldout: t('Waiting list'),
    upcoming: t('I want more info'),
  };

  return (
    <section className='mx-auto max-w-5xl space-y-12 px-6 py-16'>
      {/* Header */}
      <div className='space-y-4'>
        <Link
          to='/workshops'
          className='font-subheading text-xs font-medium tracking-wide text-gray-500 uppercase hover:underline'
        >
          ← {t('Back to workshops')}
        </Link>

        <div
          className='rich-title font-heading text-3xl leading-none font-normal tracking-[0.03em] text-balance uppercase md:text-4xl'
          dangerouslySetInnerHTML={{
            __html: name || '',
          }}
        />

        <p className='font-body text-base text-neutral-600 md:text-lg'>{locationAndDate}</p>
      </div>

      {/* Carousel */}
      <div className='relative'>
        <Carousel media={media} />

        <span className='font-subheading absolute top-6 right-6 bg-white px-5 py-2 text-sm font-medium tracking-wide text-[#E4215D] shadow'>
          {currency} {price}
        </span>
      </div>

      {/* Contenido */}
      <div className='grid grid-cols-1 gap-12 md:grid-cols-3'>
        {/* Información principal */}
        <div className='space-y-8 md:col-span-2'>
          <div
            className='font-body text-base leading-relaxed text-neutral-800 md:text-lg'
            dangerouslySetInnerHTML={{
              __html: description || '',
            }}
          />

          {includes?.length > 0 && (
            <div>
              <h3 className='font-heading mb-3 text-base leading-[1.05] font-bold tracking-tight uppercase'>
                {t('Includes')}
              </h3>

              <ul className='font-body list-inside list-disc space-y-1 text-base text-neutral-700 md:text-lg'>
                {includes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className='h-fit space-y-6 border p-6'>
          <div>
            <span className='font-subheading block text-xs font-medium tracking-wide text-gray-500 uppercase'>
              {t('Who is it for?')}
            </span>

            <p className='font-body mt-1 text-base text-neutral-800'>{audience}</p>
          </div>

          <div>
            <span className='font-subheading block text-xs font-medium tracking-wide text-gray-500 uppercase'>
              {t('Duration')}
            </span>

            <p className='font-body mt-1 text-base text-neutral-800'>
              {duration} {t('Days')}
            </p>
          </div>

          <div>
            <span className='font-subheading block text-xs font-medium tracking-wide text-gray-500 uppercase'>
              {t('Places')}
            </span>

            <p className='font-body mt-1 text-base text-neutral-800'>
              {spots > 0 ? spots : t('Sold out')}
            </p>
          </div>

          <a
            className='font-subheading block w-full cursor-pointer bg-[#E4215D] px-12 py-3 text-center text-sm font-medium tracking-wide text-white uppercase transition hover:bg-[#c91c51]'
            href={w.reserve_link}
            target='_blank'
            rel='noreferrer'
          >
            {statusCopy[status]}
          </a>
        </aside>
      </div>
    </section>
  );
}
