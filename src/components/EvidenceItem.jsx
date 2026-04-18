import { useTranslation } from 'react-i18next';
import { SOURCE_TYPE_COLORS, CONTENT_DEPTH_COLORS } from '../constants/ui';

export default function EvidenceItem({ claim, source, sourceType, contentDepth }) {
  const { t } = useTranslation();

  const typeColor = SOURCE_TYPE_COLORS[sourceType] ?? SOURCE_TYPE_COLORS.unknown;
  const depthColor = CONTENT_DEPTH_COLORS[contentDepth] ?? CONTENT_DEPTH_COLORS.snippet;

  // Truncate URL for display
  const displayUrl = source.replace(/^https?:\/\//, '').slice(0, 60);

  return (
    <li className="flex flex-col gap-2 py-3 border-b border-slate-700 last:border-0">
      <p className="text-sm text-slate-200">{claim}</p>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-amber-400 hover:underline truncate max-w-xs"
          title={source}
        >
          {displayUrl}
        </a>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeColor}`}>
          {t(`badges.${sourceType}`)}
        </span>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${depthColor}`}>
          {t(`badges.${contentDepth}`)}
        </span>
      </div>
    </li>
  );
}
