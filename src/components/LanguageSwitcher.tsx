import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="absolute top-4 right-4 z-50 flex items-center space-x-2">
      <span className="text-xs text-neutral-400">Language:</span>
      <div className="bg-neutral-800 rounded-md p-1 flex">
        <button
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            language === 'en'
              ? 'bg-neutral-700 text-white shadow-sm'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-700/50'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('el')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            language === 'el'
              ? 'bg-neutral-700 text-white shadow-sm'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-700/50'
          }`}
        >
          EL
        </button>
      </div>
    </div>
  );
}
