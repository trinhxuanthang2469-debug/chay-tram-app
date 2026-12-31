// Chấm câu trả lời: bỏ dấu, chấp nhận tên khác, viết tắt và thứ tự chữ khác nhau.
export const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
const LA = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12 };
const THAY = [[/\bdm\b/g, 'dong mach'], [/\btm\b/g, 'tinh mach'], [/\btk\b/g, 'than kinh'], [/\bdc\b/g, 'day chang'], [/\bday than kinh\b/g, 'than kinh'], [/\bdelta\b|\bdenta\b/g, 'den ta'], [/\bdai trang\b/g, 'ket trang'], [/\bkhoeo\b/g, 'kheo'], [/\bba vai\b/g, 'vai'], [/\bman khau cai\b/g, 'mang khau cai'], [/\bmau dong\b/g, 'cu'], [/\bloi cu\b/g, 'cu'], [/\bnho\b/g, 'be'], [/\bchom\b/g, 'dau'], [/\bphe vi\b/g, 'lang thang'], [/\bthu nhat\b/g, '1'], [/\bthu hai\b/g, '2'], [/\bthu ba\b/g, '3'], [/\bthu tu\b/g, '4'], [/\bthu nam\b/g, '5'], [/\bva\b|\bcua\b|\bcac\b|\bcho\b/g, ' '], [/ (muscle|bone)$/, '']];
const chuan = s => { let t = bo(s); for (const [a, b] of THAY) t = t.replace(a, b); return t.split(/\s+/).filter(Boolean).map(x => LA[x] || x).sort().join(' '); };
const ngoac = s => s.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
/** ten: các tên chấp nhận; xuong: tên xương mang mốc (nếu là mốc); ben: 'phải' | 'trái' | '' */
export function dapAn({ ten, xuong, ben, kieu }) {
  const r = new Set(), them = s => { const t = chuan(s); if (t) { r.add(t); if (ben) { r.add(chuan(s + ' ' + ben)); r.add(chuan(s + ' bên ' + ben)); } } };
  for (const t of ten) for (const u of new Set([t, ngoac(t), ...(t.match(/\(([^)]*)\)/g) || []).map(x => x.slice(1, -1)).filter(x => xuong ? x.split(' ').length > 1 : kieu === 'thankinh' && /^[IVX]+$/.test(x)).map(x => (xuong ? '' : 'thần kinh ') + x)])) {
    them(u);
    if (xuong) { const k = ngoac(xuong); them(`${u} ${k}`); them(`${u} ${k.replace(/^xương /i, '')}`); const g = u.replace(/^(.*?) (xương|đốt sống) .*$/i, '$1'); if (g !== u) them(g); them(u.replace(/ xương /i, ' ')); }
    else if (kieu === 'co' || kieu === 'xuong') them(u.replace(/^(các )?(cơ|xương) /i, ''));
  }
  return r;
}
export const dung = (traLoi, d) => { const t = chuan(traLoi); return !!t && dapAn(d).has(t); };
