import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function WorkShopCard({ workshop }) {
  const { t } = useTranslation();

  const { name, images, city, country, date, status, slug } = workshop || {};

  const statusMap = {
    available: {
      label: t('Available'),
      className: 'bg-black text-white border border-black',
    },

    upcoming: {
      label: t('Soon'),
      className: 'bg-black text-white border border-black',
    },

    soldout: {
      label: t('Sold out'),
      className: 'bg-white text-black border border-black',
    },
  };

  const safeStatus = statusMap[status] ? status : 'upcoming';

  // Evita espacios sobrantes antes de la coma y comas colgando si falta un dato
  const location = [city, country]
    .map((s) => s?.trim())
    .filter(Boolean)
    .join(', ');

  return (
    <Link
      to={`/workshops/${slug}`}
      className='
        group
        flex
        flex-col
        overflow-hidden
        transition
      '
    >
      {/* Imagen */}
      <div className='relative aspect-[3/2] w-full overflow-hidden'>
        <img
          src={images?.[0]}
          alt={name}
          className='absolute inset-0 h-full w-full object-contain'
        />

        {/* Estado */}
        <span
          className={`
            font-subheading
            absolute
            left-0
            top-0
            px-3
            py-1
            text-xs
            font-medium
            tracking-wide
            uppercase
            ${statusMap[safeStatus].className}
          `}
        >
          {statusMap[safeStatus].label}
        </span>
      </div>

      {/* Contenido */}
      <div className='flex flex-col gap-3 p-5'>
        <div
          className='rich-title font-heading text-xl leading-[1.15] font-medium tracking-[0.02em] text-balance text-black uppercase'
          dangerouslySetInnerHTML={{
            __html: name || '',
          }}
        />

        <div className='font-body text-sm text-neutral-600 md:text-base'>{location}</div>

        <div className='font-body text-sm text-neutral-700 md:text-base'>
          {date || 'Próximamente'}
        </div>

        <span className='font-subheading mt-2 inline-block text-sm font-medium tracking-wide text-[#E4215D] uppercase'>
          {t('View workshop')} →
        </span>
      </div>
    </Link>
  );
}
