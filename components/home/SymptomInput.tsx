'use client';

import { useState } from 'react';
import { BODY_PARTS } from '@/lib/utils/constants';

interface SymptomInputProps {
  onSubmit: (data: { text: string; bodyPart: string | null }) => void;
  disabled?: boolean;
}

export default function SymptomInput({ onSubmit, disabled = false }: SymptomInputProps) {
  const [text, setText] = useState('');
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit({ text: text.trim(), bodyPart: selectedPart });
  };

  const handleBodyPartClick = (partId: string) => {
    setSelectedPart(selectedPart === partId ? null : partId);
  };

  return (
    <div className="symptom-input-section">
      <div className="body-parts-section">
        <p className="section-label">Select area (optional)</p>
        <div className="body-parts-grid">
          {BODY_PARTS.map((part, index) => (
            <button
              key={part.id}
              className={`chip ${selectedPart === part.id ? 'active' : ''} delay-${index + 1}`}
              onClick={() => handleBodyPartClick(part.id)}
              id={`body-part-${part.id}`}
              type="button"
              style={{ animationFillMode: 'both' }}
            >
              <span className="chip-icon">{part.icon}</span>
              {part.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="symptom-input-wrapper">
          <textarea
            className="symptom-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Describe what you're feeling..."
            rows={4}
            id="symptom-input"
            aria-label="Describe your symptoms"
            disabled={disabled}
          />
          <button
            type="submit"
            className="symptom-submit-btn"
            disabled={!text.trim() || disabled}
            id="symptom-submit-btn"
            aria-label="Analyze symptoms"
          >
            →
          </button>
        </div>
      </form>
    </div>
  );
}
