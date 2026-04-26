'use client';

import { useState, useRef, useEffect } from 'react';

interface AnswerInputProps {
  onSubmit: (answer: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function AnswerInput({ onSubmit, disabled = false, placeholder = 'Type your answer...' }: AnswerInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!disabled) textareaRef.current?.focus();
  }, [disabled]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSubmit(value.trim());
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="symptom-input-wrapper">
        <textarea
          ref={textareaRef}
          className="symptom-textarea"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={2}
          disabled={disabled}
          aria-label="Your answer"
          style={{ minHeight: '60px' }}
        />
        <button
          type="submit"
          className="symptom-submit-btn"
          disabled={!value.trim() || disabled}
          aria-label="Send answer"
        >
          {disabled ? '⏳' : '→'}
        </button>
      </div>
      <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--gray-400)', marginTop: 'var(--space-1)', textAlign: 'right' }}>
        Press Enter to send · Shift+Enter for new line
      </p>
    </form>
  );
}
