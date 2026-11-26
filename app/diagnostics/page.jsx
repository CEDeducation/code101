'use client';
import { useRef, useState } from 'react';
import { runDiagnostics } from '../../lib/diagnostics.js';
export default function Diagnostics() {
  const busy = useRef(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState('Not run yet.');
  async function run() {
    if (busy.current) return;
    busy.current = true;
    setRunning(true); setOutput('');
    try { await runDiagnostics(line => setOutput(previous => previous + line)); }
    catch (error) { setOutput(previous => previous + '\nDiagnostics failed: ' + String(error.message || error)); }
    finally { busy.current = false; setRunning(false); }
  }
  return <main className="page fab-diagnostics">
    <a className="minor-link" href="/#workspace">← Back to Developer Studio</a>
    <p className="section-kicker">FABREADY 5 · LIVE DIAGNOSTICS</p>
    <h1 className="page-title">Check this browser</h1>
    <p className="page-description">Run small programs in browser workers and verify storage and editor asset availability. These checks do not access your drafts or use the paid AI tutor.</p>
    <button className="btn btn-primary" id="run-diagnostics" disabled={running} onClick={run}>{running ? 'Checking…' : 'Run checks'}</button>
    <div className="content-panel" aria-live="polite"><pre className="output-pre" id="diagnostic-output">{output}</pre></div>
    <p className="footnote">Python initialization can take up to 75 seconds. A Monaco asset request does not verify editor operation. Use the full browser test for that.</p>
  </main>;
}
