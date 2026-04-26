import type { AIYogaItem } from '@/lib/ai/types';

interface YogaSectionProps {
  items: AIYogaItem[];
}

export default function YogaSection({ items }: YogaSectionProps) {
  if (!items.length) return null;

  return (
    <div>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: '600', color: 'var(--gray-900)', marginBottom: 'var(--space-3)' }}>
        🧘 Yogic & Breathing Practices
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {items.map((item, i) => (
          <div
            key={i}
            className="card"
            style={{
              padding: 'var(--space-4)',
              display: 'flex',
              gap: 'var(--space-3)',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--primary-50, #f0fdf4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                flexShrink: 0,
              }}
            >
              🌿
            </div>
            <div>
              <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: '600', color: 'var(--gray-800)', margin: '0 0 2px' }}>
                {item.name}
              </p>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-600)', margin: '0 0 4px', lineHeight: '1.5' }}>
                {item.description}
              </p>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--primary-600)', margin: 0, fontWeight: '500' }}>
                Benefit: {item.benefit}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
