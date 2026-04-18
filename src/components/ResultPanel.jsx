import ReliabilityCard from './ReliabilityCard';
import BalanceMeter from './BalanceMeter';
import EvidenceSection from './EvidenceSection';
import SourceBreakdown from './SourceBreakdown';

export default function ResultPanel({ result }) {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4 mt-6">
      <ReliabilityCard
        estimatedReliability={result.estimated_reliability}
        reliabilityBasis={result.reliability_basis}
      />
      <BalanceMeter
        ratio={result.evidence_balance_ratio}
        label={result.evidence_balance_label}
      />
      <EvidenceSection titleKey="result.pros_title" items={result.pros} />
      <EvidenceSection titleKey="result.cons_title" items={result.cons} />
      <SourceBreakdown
        sources={result.sources}
        supportSources={result.support_sources}
        refutationSources={result.refutation_sources}
        usedAdversarialQueries={result.used_adversarial_queries}
      />
    </div>
  );
}
