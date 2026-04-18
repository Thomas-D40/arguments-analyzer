import { useTranslation } from 'react-i18next';

export default function ErrorBanner({ error }) {
  const { t } = useTranslation();

  if (!error) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-4 px-4 py-3 rounded-lg bg-red-900/40 border border-red-700 text-red-300 text-sm">
      {t(`errors.${error.type}`)}
    </div>
  );
}
