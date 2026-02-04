import { useTranslation } from 'react-i18next';

export default function LanguageToggle({ compact = false }) {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  const toggle = () => {
    const next = isEn ? 'bn' : 'en';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  return (
    <button
      onClick={toggle}
      className={`relative flex items-center rounded-full border border-white/20 transition-all duration-300 hover:border-white/40 ${
        compact ? 'h-7 w-14 text-xs' : 'h-8 w-16 text-sm'
      }`}
      aria-label="Toggle language"
    >
      <span
        className={`absolute top-0.5 h-6 rounded-full bg-revolution-red transition-all duration-300 ${
          compact ? 'w-6' : 'w-7'
        } ${isEn ? 'left-0.5' : compact ? 'left-[1.75rem]' : 'left-[2rem]'}`}
      />
      <span
        className={`relative z-10 flex-1 text-center font-semibold transition-colors duration-300 ${
          isEn ? 'text-white' : 'text-white/60'
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 flex-1 text-center font-semibold font-bangla transition-colors duration-300 ${
          !isEn ? 'text-white' : 'text-white/60'
        }`}
      >
        বা
      </span>
    </button>
  );
}
