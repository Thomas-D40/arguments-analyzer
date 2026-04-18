import { useTranslation } from 'react-i18next';
import EvidenceItem from './EvidenceItem';

export default function EvidenceSection({ titleKey, items }) {
  const { t } = useTranslation();
  const emptyKey = titleKey === 'result.pros_title' ? 'result.no_pros' : 'result.no_cons';

  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">
        {t(titleKey)}
      </p>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500">{t(emptyKey)}</p>
      ) : (
        <ul className="divide-y divide-slate-700">
          {items.map((item, i) => (
            <EvidenceItem
              key={i}
              claim={item.claim}
              source={item.source}
              sourceType={item.source_type}
              contentDepth={item.content_depth}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
