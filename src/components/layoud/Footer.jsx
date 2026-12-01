import { Link } from 'react-router-dom';
import { useFooter } from '@/hooks/useFooter';
import { useLogoPublic } from '@/hooks/useLogoPublic';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import SkeletonFooter from '@/components/skeletons/SkeletonFooter';
import fallbackLogo from '@/assets/joyce-evans-logo.svg';

export default function Footer() {
  const { t } = useTranslation();
  const { footer, loading, error } = useFooter();
  const { lang } = useLanguage();
  const { logo, loading: logoLoading } = useLogoPublic();

  if (loading) {
    return <SkeletonFooter />;
  }

  if (error || !footer) {
    return null;
  }

  const logoSrc = !logoLoading && logo?.image ? logo.image : fallbackLogo;

  // Normalizar los items por idioma
  const workshopItems =
    footer.footer_items
      ?.filter((item) => item.section === 'workshops')
      .map((item) => normalizeByLang(item, lang))
      .sort((a, b) => a.order - b.order) || [];

  const portfolioItems =
    footer.footer_items
      ?.filter((item) => item.section === 'portfolio')
      .map((item) => normalizeByLang(item, lang))
      .sort((a, b) => a.order - b.order) || [];

  return (
    <footer className='w-full border-t border-black bg-[#f5f5f5] py-14'>
      <div className='mx-auto flex w-[90%] max-w-[1400px] flex-col items-center gap-10'>
        {/* LOGO */}
        <img src={logoSrc} alt='Joyce Evans Photography' className='h-auto w-30' />

        {/* GRID */}
        <div className='grid w-full grid-cols-1 gap-12 text-center md:grid-cols-3'>
          {/* WORKSHOPS */}
          <div>
            <Link
              to='/workshops'
              className='font-heading text-base leading-[1.05] font-normal tracking-tight uppercase'
            >
              {t('WORKSHOPS')}
            </Link>

            {workshopItems.length > 0 && (
              <ul className='font-body mt-4 flex flex-col gap-2 text-sm md:text-base'>
                {workshopItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      className='underline underline-offset-2 hover:text-pink-600'
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* PORTFOLIO */}
          <div>
            <h3 className='font-heading text-base leading-[1.05] font-normal tracking-tight uppercase'>
              {t('PORTFOLIO')}
            </h3>

            {portfolioItems.length > 0 && (
              <ul className='font-body mt-4 flex flex-col gap-2 text-sm md:text-base'>
                {portfolioItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      className='underline underline-offset-2 hover:text-pink-600'
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CONTACT */}
          <div>
            <h3 className='font-heading text-base leading-[1.05] font-normal tracking-tight uppercase'>
              {t('CONTACT')}
            </h3>

            <ul className='font-body mt-4 flex flex-col gap-2 text-sm md:text-base'>
              {footer.contact_email && (
                <li>
                  <a
                    href={`mailto:${footer.contact_email}`}
                    className='underline underline-offset-2 hover:text-pink-600'
                  >
                    {t('EMAIL')}
                  </a>
                </li>
              )}

              {footer.instagram_link && (
                <li>
                  <a
                    href={footer.instagram_link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline underline-offset-2 hover:text-pink-600'
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <p className='font-body text-center text-sm text-neutral-700'>
          &copy; {new Date().getFullYear()} {t('Joyce Evans Photography')}.{' '}
          {t('All_rights_reserved')}.
        </p>
      </div>
    </footer>
  );
}
