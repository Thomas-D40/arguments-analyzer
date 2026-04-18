import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const MODES = ['simple', 'medium', 'hard'];

export default function ArgumentForm({ onSubmit, isLoading }) {
  const { t } = useTranslation();
  const [argument, setArgument] = useState('');
  const [mode, setMode] = useState('medium');
  const [touched, setTouched] = useState(false);

  const isTooShort = argument.trim().length < 10;
  const showValidation = touched && isTooShort;
  const canSubmit = !isTooShort && !isLoading;

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (canSubmit) onSubmit(argument.trim(), mode);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      {/* Textarea */}
      <div>
        <textarea
          value={argument}
          onChange={(e) => setArgument(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder={t('form.placeholder')}
          rows={4}
          className="w-full rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 px-4 py-3 text-sm resize-none focus:outline-none focus:border-amber-400 transition-colors"
        />
        {showValidation && (
          <p className="mt-1 text-xs text-red-400">{t('form.validation_too_short')}</p>
        )}
      </div>

      {/* Mode selector */}
      <div>
        <p className="text-xs text-slate-400 mb-2">{t('form.mode_label')}</p>
        <div className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              title={t(`form.mode_${m}_desc`)}
              onClick={() => setMode(m)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors border ${
                mode === m
                  ? 'bg-amber-400 text-slate-900 border-amber-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400 hover:text-amber-400'
              }`}
            >
              {t(`form.mode_${m}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full py-3 rounded-lg font-semibold text-sm transition-colors bg-amber-400 text-slate-900 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isLoading ? t('form.submitting') : t('form.submit')}
      </button>
    </form>
  );
}
