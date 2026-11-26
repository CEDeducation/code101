'use client';
import { useEffect, useRef, useState } from 'react';

// The existing learning engine owns this empty DOM subtree. React must not
// reconcile its children. Load it only after hydration (browser APIs required).
export default function Academy() {
  const root = useRef(null);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    let cancelled = false;
    import('../public/src/app.js').then(({mountAcademy}) => {
      if (cancelled || !root.current) return;
      if (!root.current.hasChildNodes()) mountAcademy();
      if (!root.current.hasChildNodes()) throw new Error('Academy did not render');
      setStatus('ready');
    }).catch(error => {
      if (cancelled) return;
      console.error('FabReady initialization failed', error);
      setStatus('error');
    });
    return () => { cancelled = true; };
  }, []);
  return <>
    {status === 'loading' && <div className="loading-cover" role="status"><div className="loading-orb" />Preparing FabReady Academy…</div>}
    {status === 'error' && <main className="page fab-shell-error"><h1>FabReady could not start</h1><p>Your saved progress has not been intentionally cleared. Reload to retry, or check the browser diagnostics.</p><button className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button> <a href="/diagnostics" className="minor-link">Diagnostics</a></main>}
    <div id="app" ref={root} hidden={status === 'error'} />
    <noscript>Enable JavaScript to use FabReady. The source package also includes Markdown study guides.</noscript>
  </>;
}
