import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import MotionEffects from '@/components/MotionEffects';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-space-grotesk', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono', display: 'swap' });
export const metadata: Metadata = {
  title: 'Steven Tawfik — AI Automation Engineer & AI Systems Builder',
  description: 'AI Automation Engineer & AI Systems Builder, founder of Vida AI and Serenoil. I build AI agents and automation systems, and I teach people how to use AI at work.',
  openGraph: { title: 'Steven Tawfik — AI Automation Engineer & AI Systems Builder', description: 'I build AI agents and automation systems, and I teach people how to use AI at work. Founder of Vida AI and Serenoil.', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#F6F6F3' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}><body><MotionEffects />{children}</body></html>;
}
