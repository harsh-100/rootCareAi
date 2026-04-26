import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ConditionCard from '@/components/results/ConditionCard';
import GuidanceSection from '@/components/results/GuidanceSection';
import YogaSection from '@/components/results/YogaSection';
import DoctorFinder from '@/components/results/DoctorFinder';
import { getSessionResult } from '@/lib/ai/orchestrator';
import type { AICondition } from '@/lib/ai/types';

interface ResultsPageProps {
  params: Promise<{ sessionId: string }>;
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { sessionId } = await params;
  const session = await getSessionResult(sessionId);

  if (!session || session.status !== 'completed') notFound();

  const { conditions, lifestyle, yoga, redFlags, whenToSeeDoctor } = session.results;
  const specialties = conditions.map((c) => c.specialty).filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="page-wrapper">
        <div className="content-container" style={{ paddingTop: 'var(--space-6)', paddingBottom: 'var(--space-10)' }}>

          {/* Header */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <div className="home-badge" style={{ marginBottom: 'var(--space-3)' }}>
              <span>✅</span> Analysis Complete
            </div>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
              Your Symptom Summary
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-500)' }}>
              Based on your responses, here are the possible conditions and guidance.
            </p>
          </div>

          {/* Disclaimer banner */}
          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fcd34d',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-3) var(--space-4)',
              marginBottom: 'var(--space-6)',
              fontSize: 'var(--font-size-sm)',
              color: '#92400e',
            }}
          >
            ⚠️ <strong>Not a diagnosis.</strong> These are possible conditions based on your symptoms. Always consult a qualified healthcare professional.
          </div>

          <div style={{ display: 'grid', gap: 'var(--space-8)', gridTemplateColumns: '1fr' }}>

            {/* Possible Conditions */}
            <section>
              <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: '600', color: 'var(--gray-700)', marginBottom: 'var(--space-4)' }}>
                🔍 Possible Conditions
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(conditions as AICondition[]).map((c, i) => (
                  <ConditionCard key={i} condition={c} rank={i} />
                ))}
              </div>
            </section>

            {/* Yoga */}
            {yoga?.length > 0 && (
              <section>
                <YogaSection items={yoga} />
              </section>
            )}

            {/* Lifestyle + Red flags + Doctor advice */}
            <section>
              <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: '600', color: 'var(--gray-700)', marginBottom: 'var(--space-4)' }}>
                💡 Guidance & Next Steps
              </h2>
              <GuidanceSection
                lifestyle={lifestyle ?? []}
                redFlags={redFlags ?? []}
                whenToSeeDoctor={whenToSeeDoctor ?? ''}
              />
            </section>

            {/* Doctor finder */}
            {specialties.length > 0 && (
              <section>
                <DoctorFinder specialties={specialties} />
              </section>
            )}

          </div>

          {/* Start new */}
          <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
            <a href="/" className="btn btn-primary">
              Start New Analysis
            </a>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
