'use client';

import type { ChatMode } from './types';

interface ModeSwitcherProps {
  mode: ChatMode;
  onChange: (mode: ChatMode) => void;
}

const MODES: { value: ChatMode; label: string; icon: string }[] = [
  { value: 'chat', label: 'Chat', icon: '💬' },
  { value: 'card', label: 'Card', icon: '🃏' },
];

export default function ModeSwitcher({ mode, onChange }: ModeSwitcherProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        background: 'var(--gray-100)',
        borderRadius: 'var(--radius-full)',
        padding: '3px',
        gap: '2px',
      }}
    >
      {MODES.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => onChange(m.value)}
          style={{
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            border: 'none',
            cursor: 'pointer',
            fontSize: 'var(--font-size-sm)',
            fontWeight: mode === m.value ? '600' : '400',
            background: mode === m.value ? 'white' : 'transparent',
            color: mode === m.value ? 'var(--primary-600)' : 'var(--gray-500)',
            boxShadow: mode === m.value ? 'var(--shadow-sm)' : 'none',
            transition: 'all 0.2s ease',
          }}
        >
          {m.icon} {m.label}
        </button>
      ))}
    </div>
  );
}
