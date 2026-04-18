import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <button
      onClick={() => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')}
      className="px-3 py-1 text-sm font-medium rounded border border-slate-600 text-slate-300 hover:border-amber-400 hover:text-amber-400 transition-colors"
    >
      {i18n.language === 'fr' ? 'EN' : 'FR'}
    </button>
  );
}
