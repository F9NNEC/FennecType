import type {Metadata} from 'next';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['300', '400'],
});

export const metadata: Metadata = {
  title: 'FennecType | Calm Focused Typing',
  description: 'Desert minimalist typing application designed for deep focus and mechanical response feedback.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={`${hanken.variable} ${jetbrainsMono.variable} dark`}>
      <body suppressHydrationWarning className="bg-background text-on-surface antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
