import { useContact } from '@/hooks/useContact';
import { useContactForm } from '@/hooks/useContactForm';
import { useLanguage } from '@/context/LanguageContext';
import { normalizeByLang } from '@/utils/normalizeByLang';
import { useTranslation } from 'react-i18next';
import SkeletonContact from '@/components/skeletons/SkeletonContact';

export default function ContactForm() {
  const { t } = useTranslation();

  const { contact, loading, error } = useContact();

  const { lang } = useLanguage();

  const {
    form,
    handleChange,
    handleContactMethodChange,
    handleCallRedirect,
    handleSubmit,
    sending,
    success,
    error: sendError,
  } = useContactForm();

  if (loading) return <SkeletonContact />;

  if (error) {
    return <div className='py-20 text-center text-red-500'>{error}</div>;
  }

  if (!contact) return null;

  const normalizedContact = normalizeByLang(contact, lang);

  return (
    <div className='flex min-h-screen w-full items-center justify-center p-6'>
      <section className='grid w-full max-w-5xl grid-cols-1 gap-10 md:grid-cols-2'>
        {/* Title - mobile */}
        <h1 className='page-title text-2xl md:hidden'>{normalizedContact.title}</h1>

        {/* Buttons - mobile */}
        <div className='flex gap-4 md:hidden'>
          <button
            type='button'
            onClick={handleCallRedirect}
            className={`font-subheading flex-1 cursor-pointer border px-8 py-2 text-sm font-medium tracking-wide uppercase transition ${
              form.contactMethod === 'call'
                ? 'border-[#E4215D] bg-[#E4215D] text-white'
                : 'border-gray-400'
            }`}
          >
            {normalizedContact.button_call_text}
          </button>

          <button
            type='button'
            onClick={() => handleContactMethodChange('text')}
            className={`font-subheading flex-1 cursor-pointer border px-8 py-2 text-sm font-medium tracking-wide uppercase transition ${
              form.contactMethod === 'text'
                ? 'border-[#E4215D] bg-[#E4215D] text-white'
                : 'border-gray-400'
            }`}
          >
            {normalizedContact.button_text_text}
          </button>
        </div>

        {/* Image - desktop */}
        <aside className='hidden md:block'>
          <img
            src={normalizedContact.image}
            alt={normalizedContact.title}
            className='h-[500px] w-full object-contain'
          />
        </aside>

        {/* Form */}
        <section className='flex flex-col gap-6'>
          {/* Title - desktop */}
          <h1 className='page-title hidden text-2xl md:block'>{normalizedContact.title}</h1>
          <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
            {/* Email */}
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='email'
                className='font-subheading text-xs font-medium tracking-wide uppercase'
              >
                {t('Email')} <span className='text-gray-500 normal-case'>({t('required')})</span>
              </label>

              <input
                name='email'
                placeholder={t('Email')}
                type='email'
                value={form.email}
                onChange={handleChange}
                required
                className='font-body border border-gray-300 bg-gray-200 p-2 text-base focus:ring-2 focus:ring-[#E4215D] focus:outline-none'
              />
            </div>

            {/* Name */}
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='name'
                className='font-subheading text-xs font-medium tracking-wide uppercase'
              >
                {t('Name')} <span className='text-gray-500 normal-case'>({t('required')})</span>
              </label>

              <div className='grid grid-cols-2 gap-3'>
                <input
                  name='firstName'
                  placeholder={t('First_Name')}
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  className='font-body border border-gray-300 bg-gray-200 p-2 text-base focus:ring-2 focus:ring-[#E4215D] focus:outline-none'
                />

                <input
                  name='lastName'
                  placeholder={t('Last_Name')}
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  className='font-body border border-gray-300 bg-gray-200 p-2 text-base focus:ring-2 focus:ring-[#E4215D] focus:outline-none'
                />
              </div>
            </div>

            {/* Phone */}
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='phone'
                className='font-subheading text-xs font-medium tracking-wide uppercase'
              >
                {t('Phone_number')}
              </label>

              <input
                name='phone'
                placeholder={t('Phone_number')}
                type='tel'
                value={form.phone}
                onChange={handleChange}
                className='font-body border border-gray-300 bg-gray-200 p-2 text-base focus:ring-2 focus:ring-[#E4215D] focus:outline-none'
              />
            </div>

            {/* Message */}
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='message'
                className='font-subheading text-xs font-medium tracking-wide uppercase'
              >
                {t('Message')} <span className='text-gray-500 normal-case'>({t('required')})</span>
              </label>

              <textarea
                name='message'
                value={form.message}
                onChange={handleChange}
                required
                className='font-body h-28 resize-none border border-gray-300 bg-gray-200 p-2 text-base focus:ring-2 focus:ring-[#E4215D] focus:outline-none'
              />
            </div>

            {/* Feedback */}
            {success && (
              <p className='font-body text-sm text-green-600'>
                {t('Message_sent_successfully')} ✔
              </p>
            )}

            {sendError && <p className='font-body text-sm text-red-500'>{sendError}</p>}

            {/* Submit */}
            <button
              type='submit'
              disabled={sending}
              className='font-subheading w-32 cursor-pointer bg-[#E4215D] px-6 py-2 text-sm font-medium tracking-wide text-white uppercase transition hover:bg-pink-700 disabled:opacity-50'
            >
              {sending ? t('Sending') : t('SUBMIT')}
            </button>

            {/* Buttons - desktop */}
            <div className='mt-2 hidden gap-4 md:flex'>
              <button
                type='button'
                onClick={handleCallRedirect}
                className={`font-subheading flex-1 cursor-pointer border px-8 py-2 text-sm font-medium tracking-wide uppercase transition ${
                  form.contactMethod === 'call'
                    ? 'border-[#E4215D] bg-[#E4215D] text-white'
                    : 'border-gray-400'
                }`}
              >
                {normalizedContact.button_call_text}
              </button>

              <button
                type='button'
                onClick={() => handleContactMethodChange('text')}
                className={`font-subheading flex-1 cursor-pointer border px-8 py-2 text-sm font-medium tracking-wide uppercase transition ${
                  form.contactMethod === 'text'
                    ? 'border-[#E4215D] bg-[#E4215D] text-white'
                    : 'border-gray-400'
                }`}
              >
                {normalizedContact.button_text_text}
              </button>
            </div>
          </form>
        </section>

        {/* Image - mobile */}
        <aside className='md:hidden'>
          <img
            src={normalizedContact.image}
            alt={normalizedContact.title}
            className='h-[500px] w-full object-contain'
          />
        </aside>
      </section>
    </div>
  );
}
