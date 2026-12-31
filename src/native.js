// Phần gắn với máy: giữ kết quả học, thông báo trong máy, chia sẻ, nút Back, quảng cáo AdMob.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { AdMob, AdmobConsentStatus, BannerAdSize, BannerAdPosition, BannerAdPluginEvents, InterstitialAdPluginEvents } from '@capacitor-community/admob';
import { InAppReview } from '@capacitor-community/in-app-review';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
import ADS from './ads.json';

const IOS = Capacitor.getPlatform() === 'ios', KHOA = 'on-y-khoa-demo-1', PHU = 'vo-app';
const man = () => document.body.dataset.man || '', q = s => document.querySelector(s);
window.CO_MAY_CHU = 1; window.API_GOC = 'https://chaytramykhoa.netlify.app';
crypto.randomUUID ||= () => '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));

// ---------- Kết quả học: bản chính ở localStorage, bản dự phòng ở bộ nhớ riêng của app ----------
const giu = async () => { try { const v = localStorage.getItem(KHOA); if (v) await Preferences.set({ key: KHOA, value: v }); } catch { /* lần sau lưu lại */ } };
const layLai = async () => { try { if (localStorage.getItem(KHOA)) return; const { value } = await Preferences.get({ key: KHOA }); if (value) localStorage.setItem(KHOA, value); } catch { /* máy mới */ } };
document.addEventListener('visibilitychange', () => { if (document.hidden) giu(); }); setInterval(giu, 60000);
const nho = () => { try { return JSON.parse(localStorage.getItem(PHU)) || {}; } catch { return {}; } }, ghi = o => { try { localStorage.setItem(PHU, JSON.stringify({ ...nho(), ...o })); } catch { /* bỏ qua */ } };

// ---------- Thông báo ----------
window.VO = {
  xinBao: async () => (await LocalNotifications.requestPermissions()).display,
  hen: async ds => {
    const cu = await LocalNotifications.getPending(); if (cu.notifications.length) await LocalNotifications.cancel({ notifications: cu.notifications.map(x => ({ id: x.id })) });
    if (!ds.length || (await LocalNotifications.checkPermissions()).display !== 'granted') return;
    if (!IOS) await LocalNotifications.createChannel({ id: 'hoc', name: 'Nhắc học', importance: 4, visibility: 1 });
    await LocalNotifications.schedule({ notifications: ds.map(x => ({ id: x.id, title: x.ten, body: x.nd, channelId: 'hoc', schedule: { at: x.luc, allowWhileIdle: false } })) });
  },
};

// ---------- Chia sẻ ----------
const b64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(f); });
const chia = async o => { try { const f = o.files?.[0]; if (f) { const { uri } = await Filesystem.writeFile({ path: f.name, data: await b64(f), directory: Directory.Cache }); await Share.share({ title: 'Chạy Trạm Y Khoa', text: o.text, files: [uri] }); } else await Share.share({ title: o.title, text: o.text, url: o.url }); } catch (x) { if (/cancel/i.test(x.message || '')) throw new DOMException('', 'AbortError'); throw x; } };
for (const [k, v] of [['share', chia], ['canShare', () => true]]) Object.defineProperty(navigator, k, { value: v, configurable: true });

// ---------- Nút Back của Android ----------
if (!IOS) App.addListener('backButton', () => { const p = q('.phieu'); if (p) return p.remove(); if (q('.khoa')) return q('.khoa').remove();
  if (man() === 'nha' || man() === 'chonmon' || !man()) return App.exitApp(); const n = q('.man .dau .ic, .man .tren .ic, .man [data-b=ve], .man [data-b=thoat], .man [data-di=nha], nav button, nav a'); if (n && !n.disabled) n.click(); else App.exitApp(); });

// ---------- Quảng cáo ----------
// Không đặt ở mô hình 3D, bài thi, OSCE, ca bệnh, điện tim và các bài luyện đang chạy đồng hồ.
const COBANG = new Set(['luyen', 'choi', 'tienbo', 'toi', 'cau', 'loigiai', 'xong', 'diemthi', 'ketqua', 'hettro', 'themeo', 'lich', 'lop', 'dauchon', 'thongbao']), HET = new Set(['xong', 'diemthi', 'ketqua', 'hettro']), GIAN = 20 * 6e4;
let cao = 0, coBang = false, dangHien = null, sanFull = false, truoc = '', npa = IOS;
const chua = () => { const co = !!(coBang && dangHien && cao); document.documentElement.style.setProperty('--qc', co ? `${Math.round(cao)}px` : '0px'); document.documentElement.classList.toggle('coQc', co); };
const bang = async () => { if (!coBang) return; const hien = COBANG.has(man()); if (hien === dangHien) return; dangHien = hien; chua(); try { await (hien ? AdMob.resumeBanner() : AdMob.hideBanner()); } catch { /* quảng cáo lỗi thì app vẫn chạy */ } };
const napFull = () => AdMob.prepareInterstitial({ adId: IOS ? ADS.iosFull : ADS.androidFull, isTesting: ADS.testing, npa }).catch(() => {});
const doiMan = async () => { const m = man(); if (m === truoc) return; const cu = truoc; truoc = m; bang();
  if (HET.has(m)) { const n = (nho().xong || 0) + 1; ghi({ xong: n }); if (n === 3 || n % 25 === 0) setTimeout(() => InAppReview.requestReview().catch(() => {}), 2500); giu(); }
  // Hết một lượt học, người dùng tự bấm rời màn kết quả: chỗ nghỉ tự nhiên. Hai lượt đầu không hiện, mỗi lần cách ít nhất 20 phút.
  if (HET.has(cu) && /^(nha|luyen|choi|tienbo)$/.test(m) && sanFull && (nho().xong || 0) > 2 && Date.now() - (nho().full || 0) > GIAN) { sanFull = false; ghi({ full: Date.now() }); try { await AdMob.showInterstitial(); } catch { /* bỏ qua */ } } };
const quangCao = async () => {
  try { let c = await AdMob.requestConsentInfo(); if (c.isConsentFormAvailable && c.status === AdmobConsentStatus.REQUIRED) c = await AdMob.showConsentForm(); if (c.canRequestAds === false && c.status === AdmobConsentStatus.REQUIRED) return; } catch { /* Việt Nam không thuộc vùng bắt buộc hỏi */ }
  try { await AdMob.initialize({ maxAdContentRating: 'Teen' });
    AdMob.addListener(BannerAdPluginEvents.SizeChanged, i => { if (i?.height) { cao = i.height; chua(); } });
    // Biểu ngữ tự làm mới có thể bật lại ở màn không đặt quảng cáo: mỗi lần tải xong đều xét lại
    AdMob.addListener(BannerAdPluginEvents.Loaded, () => { coBang = true; dangHien = null; bang(); });
    AdMob.addListener(BannerAdPluginEvents.FailedToLoad, () => { if (!coBang) { dangHien = null; chua(); } });
    AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => { sanFull = true; }); AdMob.addListener(InterstitialAdPluginEvents.Dismissed, napFull);
    try { const s = await AdMob.getAdaptiveBannerSize?.({ width: innerWidth }); cao = s?.height || 60; } catch { cao = 60; }
    await AdMob.showBanner({ adId: IOS ? ADS.iosBanner : ADS.androidBanner, adSize: BannerAdSize.ADAPTIVE_BANNER, position: BannerAdPosition.BOTTOM_CENTER, margin: 0, isTesting: ADS.testing, npa }); if (!COBANG.has(man())) AdMob.hideBanner().catch(() => {});
    napFull(); } catch { /* không có quảng cáo thì app vẫn dùng bình thường */ } };

// ---------- Mở app ----------
new MutationObserver(doiMan).observe(document.body, { attributes: true, attributeFilter: ['data-man'] });
layLai().finally(() => { const s = document.createElement('script'); s.type = 'module'; s.src = '/app.js'; document.body.append(s); if (Capacitor.isNativePlatform()) setTimeout(quangCao, 2500); });
