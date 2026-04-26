'use client';

import AnswerInput from './AnswerInput';

interface CardViewProps {
  questionNumber: number;
  totalQuestions: number;
  currentQuestion: string;
  isLoading: boolean;
  isComplete: boolean;
  onAnswer: (answer: string) => void;
}

export default function CardView({
  questionNumber,
  totalQuestions,
  currentQuestion,
  isLoading,
  isComplete,
  onAnswer,
}: CardViewProps) {
  const progress = Math.round((questionNumber / totalQuestions) * 100);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        padding: 'var(--space-6)',
        gap: 'var(--space-6)',
      }}
    >
      {/* Progress */}
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--gray-400)' }}>
          <span>Question {questionNumber} of ~{totalQuestions}</span>
          <span>{progress}%</span>
        </div>
        <div style={{ height: '4px', background: 'var(--gray-100)', borderRadius: 'var(--radius-full)' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--primary-500)',
              borderRadius: 'var(--radius-full)',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {/* Question card */}
      <div
        className="card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: 'var(--space-8)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-4)' }}>
          {isLoading ? '⏳' : '🌿'}
        </div>
        <p
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: '500',
            color: 'var(--gray-800)',
            lineHeight: '1.5',
          }}
        >
          {isLoading ? 'Analysing your answer...' : currentQuestion}
        </p>
      </div>

      {/* Input */}
      {!isComplete && (
        <div style={{ width: '100%', maxWidth: '480px' }}>
          <AnswerInput onSubmit={onAnswer} disabled={isLoading} />
        </div>
      )}
    </div>
  );
}
