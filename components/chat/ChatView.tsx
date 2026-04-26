'use client';

import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import AnswerInput from './AnswerInput';
import type { ChatMessage } from './types';

interface ChatViewProps {
  messages: ChatMessage[];
  isLoading: boolean;
  isComplete: boolean;
  onAnswer: (answer: string) => void;
}

export default function ChatView({ messages, isLoading, isComplete, onAnswer }: ChatViewProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--space-4)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2)' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--primary-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
              }}
            >
              🌿
            </div>
            <div className="typing-indicator">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {!isComplete && (
        <div style={{ padding: 'var(--space-4)', borderTop: '1px solid var(--gray-100)' }}>
          <AnswerInput onSubmit={onAnswer} disabled={isLoading} />
        </div>
      )}
    </div>
  );
}
