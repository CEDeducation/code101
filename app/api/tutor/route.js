import tutor from '../../../lib/tutor.js';
export const runtime = 'nodejs';
export const maxDuration = 30;
export async function POST(request) { return tutor.fetch(request); }
export async function GET(request) { return tutor.fetch(request); }
