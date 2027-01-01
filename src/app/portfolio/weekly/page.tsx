import type { Metadata } from 'next';
import { PortfolioNav } from '@/components/portfolio/PortfolioNav';
import { WeeklyReports } from '@/components/portfolio/WeeklyReports';

export const metadata: Metadata = {
  title: 'Weekly | 양민준',
  robots: { index: false, follow: false },
};

export default function WeeklyPage() {
  return (
    <div className="min-h-screen break-keep">
      <PortfolioNav currentPath="/portfolio/weekly" />
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-11 lg:px-10">
        <WeeklyReports />
      </main>
    </div>
  );
}
