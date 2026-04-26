'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ModeSwitcher from '@/components/chat/ModeSwitcher';
import ChatView from '@/components/chat/ChatView';
import CardView from '@/components/chat/CardView';
import type { ChatMessage, ChatMode } from '@/components/chat/types';
import { MAX_QUESTIONS } from '@/lib/utils/constants';

interface AnalyzeData {
  sessionId: string;
  firstQuestion: string;
  extractedSymptoms: Record<string, string>;
}

interface AnswerData {
  isComplete: boolean;
  nextQuestion?: string;
  confidenceScore: number;
}

function makeMessage(role: ChatMessage['role'], content: string): ChatMessage {
  return { id: crypto.randomUUID(), role, content, timestamp: new Date() };
}

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const sessionId = params.sessionId as string;

  const [mode, setMode] = useState<ChatMode>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [questionNumber, setQuestionNumber] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load the first question from the session that was already created
  useEffect(() => {
    const stored = sessionStorage.getItem(`rootcare_session_${sessionId}`);
    if (stored) {
      const data: AnalyzeData = JSON.parse(stored);
      const firstMsg = makeMessage('ai', data.firstQuestion);
      setMessages([firstMsg]);
      setCurrentQuestion(data.firstQuestion);
      setQuestionNumber(1);
      setIsLoading(false);
    } else {
      // Fallback: session was opened directly — session already exists in DB, fetch first question
      setError('Session data not found. Please start a new session.');
      setIsLoading(false);
    }
  }, [sessionId]);

  const handleAnswer = useCallback(async (answer: string) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, makeMessage('user', answer)]);

    try {
      const res = await fetch('/api/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, answer }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Failed to process answer');
      }

      const data: AnswerData = await res.json();

      if (data.isComplete) {
        setIsComplete(true);
        setMessages((prev) => [...prev, makeMessage('ai', "I've analysed your symptoms. Let me show you the results.")]);
        setTimeout(() => router.push(`/results/${sessionId}`), 1500);
      } else if (data.nextQuestion) {
        setMessages((prev) => [...prev, makeMessage('ai', data.nextQuestion!)]);
        setCurrentQuestion(data.nextQuestion!);
        setQuestionNumber((n) => n + 1);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, router]);

  if (error) {
    return (
      <>
        <Navbar />
        <main className="page-wrapper">
          <div className="content-container" style={{ paddingTop: 'var(--space-8)', textAlign: 'center' }}>
            <div className="card" style={{ padding: 'var(--space-12)', maxWidth: '480px', margin: '0 auto' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-4)' }}>⚠️</div>
              <p style={{ color: 'var(--gray-700)', marginBottom: 'var(--space-6)' }}>{error}</p>
              <a href="/" className="btn btn-primary">Start New Session</a>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="page-wrapper">
        <div
          className="content-container"
          style={{
            paddingTop: 'var(--space-4)',
            paddingBottom: 'var(--space-4)',
            display: 'flex',
            flexDirection: 'column',
            height: 'calc(100vh - 120px)',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'var(--space-4)',
              flexWrap: 'wrap',
              gap: 'var(--space-3)',
            }}
          >
            <div>
              <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: '700', color: 'var(--gray-900)', margin: 0 }}>
                Symptom Analysis
              </h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-400)', margin: '2px 0 0' }}>
                Answer a few questions so I can understand better
              </p>
            </div>
            <ModeSwitcher mode={mode} onChange={setMode} />
          </div>

          {/* Chat area */}
          <div className="card" style={{ flex: 1, overflow: 'hidden', padding: 0 }}>
            {mode === 'chat' ? (
              <ChatView
                messages={messages}
                isLoading={isLoading}
                isComplete={isComplete}
                onAnswer={handleAnswer}
              />
            ) : (
              <CardView
                questionNumber={questionNumber}
                totalQuestions={MAX_QUESTIONS}
                currentQuestion={currentQuestion}
                isLoading={isLoading}
                isComplete={isComplete}
                onAnswer={handleAnswer}
              />
            )}
          </div>

          {/* Disclaimer */}
          <p
            style={{
              textAlign: 'center',
              fontSize: 'var(--font-size-xs)',
              color: 'var(--gray-400)',
              marginTop: 'var(--space-3)',
            }}
          >
            ⚕️ This is not a medical diagnosis. For emergencies, call your local emergency number.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
