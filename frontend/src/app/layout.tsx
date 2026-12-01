import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'FlowAI — AI Automation', description: 'Build and manage AI automations.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uz"><body>{children}</body></html>;
}
