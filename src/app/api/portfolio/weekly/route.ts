import { NextResponse } from 'next/server';
import { denyViewer } from '@/lib/weekly/auth';
import { listWeeks, readWeek } from '@/lib/weekly/reports';

export async function GET(request: Request) {
  const denied = denyViewer(request);
  if (denied) return denied;

  const weeks = await Promise.all(
    (await listWeeks()).map(async (week) => ({ week, postings: (await readWeek(week)).postings })),
  );
  return NextResponse.json({ weeks }, { headers: { 'Cache-Control': 'no-store' } });
}
