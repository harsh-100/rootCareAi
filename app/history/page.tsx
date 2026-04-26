import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function HistoryPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrapper">
        <div className="content-container" style={{ paddingTop: 'var(--space-8)' }}>
          {/* Phase 4: History with auth */}
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>📋</div>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: 'var(--space-3)' }}>
              Your History
            </h1>
            <p style={{ color: 'var(--gray-400)', fontSize: 'var(--font-size-sm)' }}>
              Session history with optional login will be available in Phase 4.{' '}
              <br />
              Sign in to save and review your past symptom analyses.
            </p>
            <button
              className="btn btn-secondary"
              style={{ marginTop: 'var(--space-6)' }}
              disabled
            >
              Sign In to View History
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
