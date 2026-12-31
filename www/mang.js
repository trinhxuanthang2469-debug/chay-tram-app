// Gọi máy chủ. Bản xem trong Claude không có máy chủ nên COMANG = false và các mục cần mạng tự ẩn.
export const COMANG = !!window.CO_MAY_CHU, GOC = window.API_GOC || '', TRANG = GOC || (COMANG ? location.origin : 'https://chaytramykhoa.netlify.app');
export const goi = async (viec, o = {}) => { const r = await fetch(`${GOC}/api/${viec}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.loi || 'Máy chủ đang bận. Thử lại sau ít phút.'); return j; };
export const goiMa = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const moMa = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
export const maNgau = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'ABCDEFGHJKMNPQRSTVWXYZ23456789'[x % 30]).join('');
