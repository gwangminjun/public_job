import type { ReactNode } from 'react';
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-sans-kr',
  display: 'swap',
});

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${notoSansKr.variable} portfolio-theme min-h-screen bg-white text-slate-900 selection:bg-violet-100 selection:text-violet-950`}
    >
      {children}
    </div>
  );
}
