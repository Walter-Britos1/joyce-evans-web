import { useState } from 'react';
import { X, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLogoPublic } from '@/hooks/useLogoPublic';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useMenu } from '@/hooks/useMenu';
import { useTranslation } from 'react-i18next';
import fallbackLogo from '@/assets/joyce-evans-logo.svg';
import SkeletonMenu from '@/components/skeletons/SkeletonMenu';

export default function NavBar() {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [openEditorials, setOpenEditorials] = useState(false);
  const { logo, loading: logoLoading } = useLogoPublic();
  const { lang, changeLanguage } = useLanguage();
  const { menuItems, loading: menuLoading } = useMenu();

  const baseDesktopLink =
    'font-body text-lg font-normal leading-[1.05] tracking-tight uppercase text-center transition-all outline-none focus-visible:underline';
  const baseMobileLink =
    'font-body text-3xl font-normal leading-[1.05] tracking-tight uppercase hover:opacity-70 transition-opacity outline-none focus-visible:underline';
  const activeClass = 'underline underline-offset-4';

  const desktopLinkClass =
    () =>
    ({ isActive }) =>
      `${baseDesktopLink} ${isActive ? activeClass : ''}`;

  const mobileLinkClass =
    () =>
    ({ isActive }) =>
      `${baseMobileLink} ${isActive ? activeClass : ''}`;

  const logoSrc = !logoLoading && logo?.image ? logo.image : fallbackLogo;

  // Normalizar y ordenar
  const normalized =
    menuItems
      ?.map((item) => normalizeByLang(item, lang))
      .filter((item) => item.isActive)
      .sort((a, b) => a.order - b.order) || [];

  // Separar por parent
  const portraits = normalized.find((i) => i.page_key === 'portraits');
  const campaigns = normalized.find((i) => i.page_key === 'campaigns');
  const about = normalized.find((i) => i.page_key === 'about');
  const contact = normalized.find((i) => i.page_key === 'contact');
  const workshops = normalized.find((i) => i.page_key === 'workshops');
  const editorialsChildren = normalized.filter((i) => i.parent === 'editorials');

  if (menuLoading || logoLoading) return <SkeletonMenu />;

  return (
    <>
      {/* ===================== DESKTOP ===================== */}
      <nav className='hidden w-full py-4 md:block'>
        <div className='flex flex-col items-center'>
          {/* LOGO */}
          <NavLink to='/' end className='mb-4'>
            <img src={logoSrc} alt='Joyce Evans Logo' className='h-30 w-auto' />
          </NavLink>

          {/* LANGUAGE SWITCH */}
          <div className='font-body mb-8 flex gap-4 text-xs font-medium tracking-wide'>
            <button
              onClick={() => changeLanguage('en')}
              className={`uppercase transition ${lang === 'en' ? 'underline' : 'opacity-60'}`}
            >
              EN
            </button>

            <button
              onClick={() => changeLanguage('es')}
              className={`uppercase transition ${lang === 'es' ? 'underline' : 'opacity-60'}`}
            >
              ES
            </button>
          </div>

          {!menuLoading && (
            <div className='grid grid-cols-3 gap-x-10 gap-y-4 text-center'>
              {/* Portraits */}
              {portraits && (
                <NavLink to={`/${portraits.slug}`} className={desktopLinkClass()}>
                  {portraits.label}
                </NavLink>
              )}

              {/* Editorials dropdown */}
              {editorialsChildren.length > 0 && (
                <div className='relative flex flex-col items-center'>
                  <button
                    onClick={() => setOpenEditorials(!openEditorials)}
                    className={`${baseDesktopLink} ${openEditorials ? activeClass : ''}`}
                  >
                    {t('EDITORIALS')}
                  </button>

                  <div
                    className={`absolute top-full z-50 mt-2 flex origin-top flex-col space-y-2 rounded-lg bg-white px-4 py-3 shadow-lg transition-all ${
                      openEditorials
                        ? 'scale-y-100 opacity-100'
                        : 'pointer-events-none scale-y-0 opacity-0'
                    }`}
                  >
                    {editorialsChildren.map((child) => (
                      <NavLink
                        key={child.id}
                        to={`/${child.slug}`}
                        className={desktopLinkClass()}
                        onClick={() => setOpenEditorials(false)}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}

              {/* Campaigns */}
              {campaigns && (
                <NavLink to={`/${campaigns.slug}`} className={desktopLinkClass()}>
                  {campaigns.label}
                </NavLink>
              )}

              {/* Bottom row */}
              <div className='col-span-3 flex justify-center gap-x-10'>
                {workshops && (
                  <NavLink to={`/${workshops.slug}`} className={desktopLinkClass()}>
                    {workshops.label}
                  </NavLink>
                )}

                {about && (
                  <NavLink to={`/${about.slug}`} className={desktopLinkClass()}>
                    {about.label}
                  </NavLink>
                )}

                {contact && (
                  <NavLink to={`/${contact.slug}`} className={desktopLinkClass()}>
                    {contact.label}
                  </NavLink>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ===================== MOBILE ===================== */}
      <div className='md:hidden'>
        <header className='fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-white px-6 py-4 shadow-sm'>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <NavLink to='/' end className='absolute left-1/2 -translate-x-1/2'>
            <img src={logoSrc} alt='Joyce Evans Logo' className='h-16 w-auto' />
          </NavLink>

          <div className='w-10' />
        </header>

        <div
          className={`fixed top-0 left-0 z-40 h-full w-80 transform bg-white shadow-2xl transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='px-8 pt-24'>
            <nav className='flex flex-col space-y-5'>
              {normalized.map((item) => (
                <NavLink
                  key={item.id}
                  to={`/${item.slug}`}
                  className={mobileLinkClass()}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}

              <div className='flex gap-6 pt-8'>
                <button
                  onClick={() => {
                    changeLanguage('en');
                    setIsOpen(false);
                  }}
                  className={`font-body text-base font-medium tracking-wide ${
                    lang === 'en' ? 'underline' : 'opacity-60'
                  }`}
                >
                  EN
                </button>

                <button
                  onClick={() => {
                    changeLanguage('es');
                    setIsOpen(false);
                  }}
                  className={`font-body text-base font-medium tracking-wide ${
                    lang === 'es' ? 'underline' : 'opacity-60'
                  }`}
                >
                  ES
                </button>
              </div>
            </nav>
          </div>
        </div>

        {isOpen && (
          <div
            className='fixed inset-0 z-30 bg-black/50'
            onClick={() => setIsOpen(false)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setIsOpen(false);
            }}
            role='button'
            tabIndex={0}
          />
        )}

        <div className='h-20' />
      </div>
    </>
  );
}
