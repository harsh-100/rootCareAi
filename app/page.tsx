'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DisclaimerModal from '@/components/layout/DisclaimerModal';
import SymptomInput from '@/components/home/SymptomInput';
import QuickSymptoms from '@/components/home/QuickSymptoms';
import { QuickSymptom } from '@/lib/utils/constants';

interface AnalyzeResponse {
  sessionId: string;
  firstQuestion: string;
  extractedSymptoms: Record<string, string>;
}

const trustIndicators = [
  { icon: '🔒', text: 'Private & Secure' },
  { icon: '⚡', text: 'Instant Analysis' },
  { icon: '🧘', text: 'Wellness Guidance' },
];

export default function HomePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSymptomSubmit = async ({ text, bodyPart }: { text: string; bodyPart: string | null }) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, bodyPart }),
      });

      if (!res.ok) throw new Error('Failed to analyze symptoms');

      const data: AnalyzeResponse = await res.json();
      // Store session data for the chat page to read without an extra API call
      sessionStorage.setItem(`rootcare_session_${data.sessionId}`, JSON.stringify(data));
      router.push(`/chat/${data.sessionId}`);
    } catch (error) {
      console.error('Error:', error);
      // TODO: Show error toast
      setIsSubmitting(false);
    }
  };

  const handleQuickSymptom = (symptom: QuickSymptom) => {
    handleSymptomSubmit({ text: symptom.text, bodyPart: symptom.bodyPart });
  };

  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="home" id="main-content">
        <div className="home-hero">
          <div className="home-badge">
            <span>🌿</span>
            AI-Powered Symptom Understanding
          </div>

          <h1 className="home-title">
            Understand Your{' '}
            <span className="home-title-accent">Symptoms</span>
          </h1>

          <p className="home-subtitle">
            Describe what you&apos;re feeling and get AI-powered insights on possible
            conditions, lifestyle tips, and wellness guidance.
          </p>

          <SymptomInput onSubmit={handleSymptomSubmit} disabled={isSubmitting} />
          <QuickSymptoms onSelect={handleQuickSymptom} />

          <div
            className="animate-fade-in"
            style={{
              marginTop: 'var(--space-8)',
              display: 'flex',
              gap: 'var(--space-6)',
              flexWrap: 'wrap',
              justifyContent: 'center',
              animationDelay: '500ms',
              animationFillMode: 'both',
            }}
          >
            {trustIndicators.map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--gray-500)',
                }}
              >
                <span>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
