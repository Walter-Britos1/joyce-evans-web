import { useAboutUs } from '@/hooks/useAboutUs';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import SkeletonAbout from '@/components/skeletons/SkeletonAbout';

export default function AboutUs() {
  const { t } = useTranslation();

  const { about, loading, error } = useAboutUs();

  const { lang } = useLanguage();

  if (loading) return <SkeletonAbout />;

  if (error) {
    return <div className='py-20 text-center text-red-500'>{error}</div>;
  }

  if (!about) return null;

  const normalizedAbout = normalizeByLang(about, lang);

  const descriptionHtml = normalizedAbout.description
    .split(/(?:\r\n|\n){2,}/) // dos o más saltos = nuevo párrafo
    .map((p) => `<p>${p.replace(/\r?\n/g, '<br />')}</p>`) // un salto simple = <br>
    .join('');

  return (
    <div className='bg-white p-8'>
      <div className='mx-auto w-[90%] max-w-6xl'>
        {/* Top Section */}
        <div className='mb-20 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8'>
          {/* Image */}
          <div className='flex items-start justify-end md:order-2'>
            <div className='w-[95%]'>
              <img
                src={normalizedAbout.image}
                alt={normalizedAbout.title}
                className='h-auto max-h-[500px] w-full object-contain object-right'
              />
            </div>
          </div>

          {/* Text */}
          <div className='flex flex-col md:order-1'>
            <div
              className='rich-title section-title mb-6 text-xl md:text-3xl'
              dangerouslySetInnerHTML={{
                __html: normalizedAbout.title,
              }}
            />

            <div
              lang={lang}
              className='font-body text-base leading-relaxed text-left text-neutral-900 md:text-lg md:text-justify md:hyphens-auto [&_p]:mb-3 [&_p:last-child]:mb-0 [&_*]:font-body!'
              dangerouslySetInnerHTML={{ __html: descriptionHtml }}
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className='text-center'>
          <h2 className='section-title mb-4 pl-[0.04em] text-xl md:text-3xl'>{t('MY_CONTACT')}</h2>

          <p className='font-body mb-6 text-base text-neutral-900 md:text-lg'>
            {t('Lets_connect_and_create_something_powerful')}
          </p>

          <a
            href='mailto:joycefashionphotographer@gmail.com'
            className='font-subheading inline-block bg-[#E4215D] px-12 py-3 text-sm font-medium tracking-wide text-white uppercase transition hover:bg-pink-700'
          >
            {t('EMAIL')}
          </a>
        </div>
      </div>
    </div>
  );
}
