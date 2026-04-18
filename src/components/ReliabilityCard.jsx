import { useTranslation } from 'react-i18next';

export default function ReliabilityCard({ estimatedReliability, reliabilityBasis }) {
  const { t } = useTranslation();

  // Score as percentage (0.0–1.0 → 0–100)
  const pct = Math.round(estimatedReliability * 100);

  // Color based on score
  const scoreColor =
    pct >= 70 ? 'text-emerald-400' :
    pct >= 45 ? 'text-amber-400' :
    'text-red-400';

  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">
        {t('result.reliability_title')}
      </p>
      <div className="flex items-center gap-4 mb-3">
        <span className={`text-4xl font-bold ${scoreColor}`}>{pct}%</span>
        {/* Bar */}
        <div className="flex-1 h-2 rounded-full bg-slate-700">
          <div
            className={`h-2 rounded-full transition-all ${
              pct >= 70 ? 'bg-emerald-400' : pct >= 45 ? 'bg-amber-400' : 'bg-red-400'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <p className="text-xs text-slate-400 italic">{reliabilityBasis}</p>
    </div>
  );
}
