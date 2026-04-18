import { useTranslation } from 'react-i18next';

export default function SourceBreakdown({ sources, supportSources, refutationSources, usedAdversarialQueries }) {
  const { t } = useTranslation();

  const counts = [
    { key: 'total',        value: sources.total },
    { key: 'academic',     value: sources.academic },
    { key: 'news',         value: sources.news },
    { key: 'fact_check',   value: sources.fact_check },
    { key: 'statistical',  value: sources.statistical },
    { key: 'full_text',    value: sources.full_text },
    { key: 'abstract_only', value: sources.abstract_only },
  ];

  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {t('result.sources_title')}
        </p>
        <span
          className={`px-2 py-0.5 rounded text-xs font-medium ${
            usedAdversarialQueries
              ? 'bg-amber-900 text-amber-300'
              : 'bg-slate-700 text-slate-400'
          }`}
        >
          {usedAdversarialQueries ? t('result.adversarial_used') : t('result.adversarial_not_used')}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {counts.map(({ key, value }) => (
          <div key={key} className="rounded-lg bg-slate-700 px-3 py-2">
            <p className="text-xs text-slate-400">{t(`sources.${key}`)}</p>
            <p className="text-lg font-semibold text-slate-100">{value}</p>
          </div>
        ))}
        <div className="rounded-lg bg-slate-700 px-3 py-2">
          <p className="text-xs text-slate-400">Support</p>
          <p className="text-lg font-semibold text-emerald-400">{supportSources}</p>
        </div>
        <div className="rounded-lg bg-slate-700 px-3 py-2">
          <p className="text-xs text-slate-400">Refutation</p>
          <p className="text-lg font-semibold text-red-400">{refutationSources}</p>
        </div>
      </div>
    </div>
  );
}
