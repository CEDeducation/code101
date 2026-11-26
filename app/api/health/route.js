export const dynamic = 'force-dynamic';
export function GET() {
  // A server liveness check only; the diagnostics page tests browser runtimes.
  return Response.json({status:'ok', version:'5.0.0', framework:'nextjs'}, {headers:{'Cache-Control':'no-store'}});
}
