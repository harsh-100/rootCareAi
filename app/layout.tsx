import type { Metadata } from 'next';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'RootCare AI — Understand Your Symptoms',
  description:
    'AI-powered symptom understanding app. Describe your symptoms, get intelligent follow-up questions, understand possible conditions, and receive lifestyle & wellness guidance.',
  keywords: ['symptom checker', 'AI health', 'wellness', 'yoga', 'medical guidance'],
  openGraph: {
    title: 'RootCare AI — Understand Your Symptoms',
    description:
      'From pain to clarity — powered by AI. Understand what is happening to you and what to do next.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
