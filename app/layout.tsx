import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Provider } from '@/components/provider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mertensiaos.github.io'),
  title: { default: 'MertensiaOS', template: '%s · MertensiaOS' },
  description: 'A Fedora bootc desktop with GNOME, encrypted homes, and automatic boot recovery.',
  icons: { icon: '/project/soft-bloom-purple.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
