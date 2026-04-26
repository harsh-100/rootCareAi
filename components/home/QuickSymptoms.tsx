'use client';

import { QUICK_SYMPTOMS, QuickSymptom } from '@/lib/utils/constants';

interface QuickSymptomsProps {
  onSelect: (symptom: QuickSymptom) => void;
}

export default function QuickSymptoms({ onSelect }: QuickSymptomsProps) {
  return (
    <div className="quick-symptoms-section">
      <p className="section-label">Or try a common symptom</p>
      <div className="quick-symptoms-grid">
        {QUICK_SYMPTOMS.map((symptom, index) => (
          <button
            key={symptom.text}
            className={`quick-symptom-chip delay-${index + 1}`}
            onClick={() => onSelect(symptom)}
            id={`quick-symptom-${symptom.bodyPart}-${index}`}
            style={{ animationFillMode: 'both' }}
          >
            {symptom.text}
          </button>
        ))}
      </div>
    </div>
  );
}
