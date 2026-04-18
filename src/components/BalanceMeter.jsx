import { useTranslation } from 'react-i18next';
import { BALANCE_LABEL_COLORS } from '../constants/ui';

export default function BalanceMeter({ ratio, label }) {
  const { t } = useTranslation();

  const pct = ratio != null ? Math.round(ratio * 100) : null;
  const labelColor = BALANCE_LABEL_COLORS[label] ?? 'text-slate-400';

  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">
        {t('result.balance_title')}
      </p>

      {pct != null ? (
        <>
          {/* Bar: amber = supporting, slate = contradicting */}
          <div className="w-full h-3 rounded-full bg-slate-700 mb-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-400 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>{t('result.pros_title')}</span>
            <span>{t('result.cons_title')}</span>
          </div>
        </>
      ) : (
        <p className="text-sm text-slate-500 mb-2">—</p>
      )}

      <p className={`text-sm font-medium ${labelColor}`}>{label}</p>
    </div>
  );
}
