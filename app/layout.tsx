import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Manrope } from 'next/font/google';
import './globals.css';
import MotionEffects from '@/components/MotionEffects';

const manrope = Manrope({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-manrope', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-jetbrains-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Steven Tawfik — AI Automation Engineer & AI Systems Builder',
  description: 'AI Automation Engineer & AI Systems Builder, founder of Vida AI and Serenoil. I build AI agents and automation systems, and I teach people how to use AI at work.',
  openGraph: { title: 'Steven Tawfik — AI Automation Engineer & AI Systems Builder', description: 'I build AI agents and automation systems, and I teach people how to use AI at work. Founder of Vida AI and Serenoil.', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}><body><MotionEffects />{children}</body></html>;
}
