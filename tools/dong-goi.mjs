// Chép bản web đã đóng gói (../chay-tram-y-khoa/web và kho tài nguyên) vào www/, mọi tệp nằm sẵn trong app.
import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
const W = '../chay-tram-y-khoa/web', K = '../chay-tram-tai-nguyen/v2', TAI = 'https://trinhxuanthang2469-debug.github.io/chay-tram-tai-nguyen/v2/', D = 'www';
execSync('node dong-goi.mjs', { cwd: '../chay-tram-y-khoa', stdio: 'inherit' });
fs.rmSync(D, { recursive: true, force: true }); fs.cpSync(W, D, { recursive: true }); fs.cpSync(K, D, { recursive: true });
for (const f of ['sw.js', 'app.webmanifest', 'chinh-sach.html', 'icon', 'app-ads.txt', '_headers']) fs.rmSync(path.join(D, f), { recursive: true, force: true });
for (const f of fs.readdirSync(D).filter(x => /\.(js|html)$/.test(x))) { const p = path.join(D, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll(TAI, '/')); }
let h = fs.readFileSync(D + '/index.html', 'utf8'); const thay = (a, b) => { if (!(a instanceof RegExp ? a.test(h) : h.includes(a))) throw new Error('không thấy ' + a); h = h.replace(a, b); };
thay('<script type="module" src="app.js"></script>', '<script src="/native.js"></script>'); thay(/\n?<script>if\("serviceWorker"in navigator\).*?<\/script>/, ''); thay(/<link rel="manifest"[^>]*>/, ''); h = h.replace(/<link rel="(apple-touch-)?icon"[^>]*>/g, '').replace(/<meta (name|property)="(og:|twitter:|apple-mobile)[^>]*>/g, '').replace(/ crossorigin(?=>)/g, '').replace(/<script>[^<]*CO_MAY_CHU=1[^<]*<\/script>/, '').replace('min-width:760px', 'min-width:99999px');
thay('</style></head>', `:root{--tren:max(env(safe-area-inset-top,0px),var(--safe-area-inset-top,0px));--duoi:max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px));--qc:0px}
select{-webkit-appearance:none;appearance:none;min-height:48px;padding-right:36px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%234a666c' stroke-width='2'%3E%3Cpath d='M1 1l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center}
html,body{background:#0F4C5C;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,.maTo{-webkit-user-select:text;user-select:text}
#may{position:fixed;top:var(--tren);left:0;right:0;bottom:calc(var(--duoi) + var(--qc) + var(--nhan,0px));height:auto;width:auto;max-width:640px;margin:0 auto}
.qcNhan{position:fixed;left:0;right:0;bottom:calc(var(--duoi) + var(--qc));height:16px;line-height:16px;text-align:center;font-size:11px;color:#b5ccce;display:none}html.coQc{--nhan:16px}html.coQc .qcNhan{display:block}
</style></head>`);
thay('<main id="may">', '<div class="qcNhan">Quảng cáo</div><main id="may">');
fs.writeFileSync(D + '/index.html', h); execSync('npm run -s native', { stdio: 'inherit' });
const xau = []; let mb = 0; const di = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) di(p); else { mb += fs.statSync(p).size; if (/\.(js|html|css)$/.test(f) && f !== 'native.js' && fs.readFileSync(p, 'utf8').includes('github.io')) xau.push(p); } } }; di(D); console.log('www', (mb / 1e6).toFixed(1), 'MB', xau.length ? 'CÒN TRỎ RA NGOÀI ' + xau : 'đủ trong app');
