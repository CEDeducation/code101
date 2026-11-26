import assert from 'node:assert/strict';
import fs from 'node:fs';
import {GET as health} from '../app/api/health/route.js';
import {POST,GET} from '../app/api/tutor/route.js';
import config from '../next.config.mjs';
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
const vercel=JSON.parse(fs.readFileSync('vercel.json','utf8'));
assert.equal(pkg.engines.node,'22.x');assert.ok(pkg.dependencies.next);assert.equal(pkg.dependencies.react,pkg.dependencies['react-dom']);
assert.match(pkg.scripts.build,/next build$/);assert.equal(pkg.scripts.start,'next start');assert.equal(vercel.framework,'nextjs');assert.ok(!('outputDirectory' in vercel));assert.ok(!fs.existsSync('public/index.html'));assert.ok(!fs.existsSync('api/tutor.js'));
const redirects=await config.redirects();assert.ok(redirects.some(r=>r.source==='/diagnostics.html'&&r.destination==='/diagnostics'));
const h=health();assert.equal(h.status,200);assert.equal((await h.json()).framework,'nextjs');
const saved=process.env.ENABLE_AI_TUTOR;delete process.env.ENABLE_AI_TUTOR;
try {assert.equal((await POST(new Request('http://localhost/api/tutor',{method:'POST',body:'{}'}))).status,503);assert.equal((await GET(new Request('http://localhost/api/tutor'))).status,405);}finally{if(saved!==undefined)process.env.ENABLE_AI_TUTOR=saved;}
console.log('PASS: Next.js configuration, route exports, health and disabled tutor handlers, compatibility redirects, no conflicting static entrypoint. Does not replace next build.');
