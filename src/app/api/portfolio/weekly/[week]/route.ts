import { NextResponse } from 'next/server';
import { denyViewer } from '@/lib/weekly/auth';
import { listWeeks, readWeek } from '@/lib/weekly/reports';

interface RouteContext {
  params: Promise<{ week: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const denied = denyViewer(request);
  if (denied) return denied;

  // Only listed names are read, so the parameter cannot point outside the folder.
  const { week } = await context.params;
  if (!(await listWeeks()).includes(week)) {
    return NextResponse.json({ error: '해당 주차의 공고가 없습니다.' }, { status: 404 });
  }

  // Plain text: the report embeds third-party posting text and must not run on this origin.
  return new NextResponse((await readWeek(week)).html, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    },
  });
}
