import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function LoadingState() {
  const { t } = useTranslation();
  const messages = t('loading.messages', { returnObjects: true });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="flex flex-col items-center gap-4 py-12">
      {/* Spinner */}
      <div className="w-10 h-10 rounded-full border-4 border-slate-700 border-t-amber-400 animate-spin" />
      <p className="text-slate-400 text-sm animate-pulse">{messages[index]}</p>
    </div>
  );
}
