interface DoctorFinderProps {
  specialties: string[];
}

export default function DoctorFinder({ specialties }: DoctorFinderProps) {
  const uniqueSpecialties = [...new Set(specialties)];

  return (
    <div className="card" style={{ padding: 'var(--space-5)' }}>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: '600', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
        📍 Find a Doctor Near You
      </h3>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>
        Based on your symptoms, you may want to consult:
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {uniqueSpecialties.map((s) => (
          <span
            key={s}
            style={{
              background: 'var(--primary-50, #f0fdf4)',
              color: 'var(--primary-700, #15803d)',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: '500',
            }}
          >
            {s}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
        {uniqueSpecialties.map((s) => (
          <a
            key={s}
            href={`https://www.google.com/maps/search/${encodeURIComponent(s + ' near me')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ fontSize: 'var(--font-size-sm)' }}
          >
            Search {s} →
          </a>
        ))}
      </div>
    </div>
  );
}
