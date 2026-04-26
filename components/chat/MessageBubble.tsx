import type { ChatMessage } from './types';

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isAI = message.role === 'ai';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isAI ? 'flex-start' : 'flex-end',
        marginBottom: 'var(--space-3)',
      }}
    >
      {isAI && (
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
            marginRight: 'var(--space-2)',
            flexShrink: 0,
            alignSelf: 'flex-end',
          }}
        >
          🌿
        </div>
      )}
      <div
        style={{
          maxWidth: '75%',
          padding: 'var(--space-3) var(--space-4)',
          borderRadius: isAI ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
          background: isAI ? 'white' : 'var(--primary-600)',
          color: isAI ? 'var(--gray-800)' : 'white',
          fontSize: 'var(--font-size-base)',
          lineHeight: '1.5',
          boxShadow: isAI ? 'var(--shadow-sm)' : 'none',
          border: isAI ? '1px solid var(--gray-100)' : 'none',
        }}
      >
        {message.content}
      </div>
    </div>
  );
}
