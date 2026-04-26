import type { AICondition } from '@/lib/ai/types';

interface ConditionCardProps {
  condition: AICondition;
  rank: number;
}

const CONFIDENCE_STYLES: Record<AICondition['confidence'], { bg: string; text: string; label: string }> = {
  high:   { bg: 'var(--success-50, #f0fdf4)',  text: 'var(--success-700, #15803d)', label: 'High match' },
  medium: { bg: 'var(--warning-50, #fffbeb)',  text: 'var(--warning-700, #b45309)', label: 'Moderate match' },
  low:    { bg: 'var(--gray-50)',              text: 'var(--gray-500)',             label: 'Possible match' },
};

export default function ConditionCard({ condition, rank }: ConditionCardProps) {
  const style = CONFIDENCE_STYLES[condition.confidence];
  const barWidth = Math.round(condition.confidenceScore * 100);

  return (
    <div
      className="card"
      style={{
        padding: 'var(--space-5)',
        borderLeft: rank === 0 ? '3px solid var(--primary-500)' : '3px solid var(--gray-200)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
        <div>
          <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: '600', color: 'var(--gray-900)', margin: 0 }}>
            {condition.name}
          </h3>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-500)', margin: '2px 0 0' }}>
            See: {condition.specialty}
          </p>
        </div>
        <span
          style={{
            background: style.bg,
            color: style.text,
            padding: '3px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: '600',
            whiteSpace: 'nowrap',
          }}
        >
          {style.label}
        </span>
      </div>

      {/* Confidence bar */}
      <div style={{ height: '4px', background: 'var(--gray-100)', borderRadius: 'var(--radius-full)', marginBottom: 'var(--space-3)' }}>
        <div
          style={{
            height: '100%',
            width: `${barWidth}%`,
            background: rank === 0 ? 'var(--primary-500)' : 'var(--gray-300)',
            borderRadius: 'var(--radius-full)',
          }}
        />
      </div>

      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-600)', margin: 0, lineHeight: '1.5' }}>
        {condition.reason}
      </p>
    </div>
  );
}
