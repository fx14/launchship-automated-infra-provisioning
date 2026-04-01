import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const mono = JetBrains_Mono({
  subsets:  ['latin'],
  variable: '--font-mono',
  weight:   ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title:       'Launchship — Idea to Infrastructure',
  description: 'Spin up Supabase, Vercel, and a domain from a single prompt.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body className="min-h-screen bg-te-bg text-te-text font-mono antialiased">
        {children}
      </body>
    </html>
  );
}
