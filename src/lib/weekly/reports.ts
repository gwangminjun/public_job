import 'server-only';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/** One file per ISO week, committed by the weekly automation. next.config.ts adds them to the API bundle. */
const FOLDER = path.join(process.cwd(), 'data/weekly');

/** `html` is a complete document that embeds third-party posting text. */
type WeeklyReport = { postings: number; html: string };

/** Week identifiers such as `2026-W53`, newest first. */
export async function listWeeks(): Promise<string[]> {
  const files = await readdir(FOLDER);
  return files.filter((file) => file.endsWith('.json')).map((file) => file.slice(0, -5)).sort().reverse();
}

export async function readWeek(week: string): Promise<WeeklyReport> {
  return JSON.parse(await readFile(path.join(FOLDER, `${week}.json`), 'utf8'));
}
