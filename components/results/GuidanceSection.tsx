interface GuidanceSectionProps {
  lifestyle: string[];
  redFlags: string[];
  whenToSeeDoctor: string;
}

export default function GuidanceSection({ lifestyle, redFlags, whenToSeeDoctor }: GuidanceSectionProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {/* Lifestyle tips */}
      <div className="card" style={{ padding: 'var(--space-5)' }}>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: '600', color: 'var(--gray-900)', marginBottom: 'var(--space-3)' }}>
          🌱 Lifestyle Tips
        </h3>
        <ul style={{ margin: 0, padding: '0 0 0 var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {lifestyle.map((tip, i) => (
            <li key={i} style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-700)', lineHeight: '1.5' }}>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* When to see doctor */}
      <div className="card" style={{ padding: 'var(--space-5)', borderLeft: '3px solid var(--primary-400)' }}>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: '600', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
          🩺 When to See a Doctor
        </h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-700)', margin: 0, lineHeight: '1.6' }}>
          {whenToSeeDoctor}
        </p>
      </div>

      {/* Red flags */}
      {redFlags.length > 0 && (
        <div
          className="card"
          style={{
            padding: 'var(--space-5)',
            background: '#fff5f5',
            borderLeft: '3px solid #fc8181',
          }}
        >
          <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: '600', color: '#c53030', marginBottom: 'var(--space-3)' }}>
            🚨 Seek Immediate Help If
          </h3>
          <ul style={{ margin: 0, padding: '0 0 0 var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {redFlags.map((flag, i) => (
              <li key={i} style={{ fontSize: 'var(--font-size-sm)', color: '#742a2a', lineHeight: '1.5' }}>
                {flag}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
