// Nạp từng hệ cơ quan: bản nhẹ trước để hiện ngay, bản đầy đủ sau. Mỗi hệ vẽ gộp trong một lệnh nên xoay mượt.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

export const HE = [
  ['xuong', 'Xương', '#ead9bf'], ['co', 'Cơ', '#c25a42'], ['dongmach', 'Động mạch', '#d8322f'], ['tinhmach', 'Tĩnh mạch', '#3f62c8'],
  ['thankinh', 'Thần kinh', '#f2b83a'], ['noitang', 'Nội tạng', '#c98476'], ['nao', 'Não, tủy sống', '#e3bfb4'], ['giacquan', 'Mắt, tai', '#dfe8ea'], ['sau', 'Cấu trúc sâu', '#e9a23b'],
  ['bachhuyet', 'Bạch huyết', '#7dbb74'], ['daychang', 'Dây chằng', '#dfe6dc'], ['sun', 'Sụn khớp', '#a9cfd2'], ['bao', 'Bao hoạt dịch', '#86b6dc'], ['mac', 'Mạc, cân', '#d5d3c8'], ['nu', 'Sinh dục nữ, vú', '#d98a96'],
];
// Màu riêng của nội tạng, mắt, não. Dòng đầu tiên khớp tên sẽ được dùng.
const MAU = [
  [/(uterine|vaginal|ovarian|clitoris).*artery|artery of clitoris/i, '#d8322f'], [/(uterine|ovarian|dorsal) vein/i, '#3f62c8'], [/nerve of clitoris/i, '#f2b83a'], [/^uterus|^vagina$/i, '#c9707a'], [/^ovary/i, '#ecc3a8'], [/uterine tube/i, '#dd8f86'], [/mammary/i, '#e6bd84'], [/lactiferous/i, '#f0dfc8'], [/nipple|areola/i, '#b5675f'], [/^(urinary bladder|urethra)$/i, '#d9b48c'], [/^(rectum|anal canal|sigmoid colon)$/i, '#c4796a'], [/sphincter|compressor/i, '#c25a42'],
  [/^sinus of|cells of ethmoid/i, '#8fb7c9'], [/^mesentery/i, '#e4c66f'], [/^(malleus|incus|stapes)$/i, '#ead9bf'], [/external ear/i, '#dba78f'],
  [/liver/i, '#8c4030'], [/gallbladder|cystic duct|bile|hepatic duct/i, '#5f8a4e'], [/pancrea/i, '#d9a96c'], [/kidney/i, '#8f3f38'], [/suprarenal/i, '#d8a24e'], [/lobe of .* lung/i, '#d9a09a'], [/pleura/i, '#c9d6da'],
  [/trachea|bronch/i, '#dfe0d2'], [/ventricle$|atrium/i, '#a83a34'], [/pericardium/i, '#e0c39a'], [/leaflet|papillary/i, '#ead7c0'], [/stomach|duoden/i, '#d08f80'], [/jejun|ileum/i, '#d99a86'], [/colon|caecum|appendix|rectum|taenia/i, '#c4796a'], [/omentum|meso/i, '#e4c66f'],
  [/oesophagus|pharynx/i, '#c77a68'], [/thyroid gland/i, '#a5443c'], [/parathyroid/i, '#d9a04a'], [/parotid|submandib|sublingual/i, '#dcaa7c'], [/tongue|gingiva|palate|fold|mucosa/i, '#cf6f6a'], [/bladder|ureter|urethra|pelvis/i, '#d9b48c'], [/prostat|seminal|testis|epididym|ductus|utricle/i, '#cf9c80'],
  [/spleen/i, '#6e3350'], [/thymus/i, '#d6a78e'], [/tonsil/i, '#cf7f78'], [/thoracic duct|trunk|lymphatic duct/i, '#c9d99a'],
  [/iris|ciliary/i, '#54748c'], [/cornea|vitreous|chamber|segment of eye/i, '#cfe6ee'], [/lens/i, '#e6eef0'], [/retina/i, '#c86b4a'], [/sclera/i, '#f1efe8'], [/lacrimal/i, '#d9a893'], [/cochlea|vestibule/i, '#c9b2dc'],
  [/dura|falx|tentorium/i, '#dcd9c8'], [/ventricle|aqueduct|canal|chamber/i, '#79a9c9'], [/tract|fascicul/i, '#e6d3a1'], [/white matter|callosum|fornix|commissure|peduncle|stria/i, '#f0e8da'], [/nucleus|nuclei|thalam|putamen|pallidus|amygd|hippocamp|hypothal|horn|substance|habenula|geniculate|colliculus/i, '#b98f86'], [/hypophysis|pineal/i, '#d58a5e'],
];
const TRONG = { mac: .38, bao: .5 };
const RONG = /^mesentery|mammary|pleura|pericardium|omentum|mesocolon|meso-|cornea|vitreous|chamber|segment of eye|dura$|tunica|capsule|capsules|membran/i;
export const DS = [], LO = new Map(); let TEN = {}, giai, so = 0;
export const goc = new THREE.Group(), SAU = {};
export const NHE = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900;
export const khoiDau = async () => { TEN = await (await fetch('ten.json')).json(); self.createImageBitmap = undefined; };
const doc = async (url, kb, tien) => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const d = r.body.getReader(), k = []; let n = 0; for (;;) { const { done, value } = await d.read(); if (done) break; k.push(value); n += value.length; tien?.(Math.min(1, n / kb)); } return new Blob(k).arrayBuffer(); };
const giaiMa1 = (buf, kieu) => new Promise((ok, loi) => { const d = giai?.[kieu] || new DRACOLoader().setDecoderPath('/draco/').setDecoderConfig({ type: kieu }); (giai ||= {})[kieu] = d; new GLTFLoader().setDRACOLoader(d).parse(buf.slice(0), '', ok, loi); });
const giaiMa = async buf => { try { return await giaiMa1(buf, 'wasm'); } catch (e) { console.warn('wasm không chạy, dùng js', e); return giaiMa1(buf, 'js'); } };
const nghi = () => new Promise(ok => setTimeout(ok, 0));

// ---------- Kiểu vẽ của một mảnh: màu, lớp ảnh vân, độ trong, trạng thái (1 đang chọn, 2 tô vàng, 3 báo sai) ----------
export const kieu = (mau, lop = -1, op = 0, st = 0, he = '') => ({ mau: new THREE.Color(mau), lop, op, st, he, get transparent() { return this.op > 0; } });
const ma = v => v.lop + 1 + v.st * 256 + Math.min(.99, v.op);
export const chung = { uVien: { value: .32 } }, VAN = new Map();
const vanCua = he => { if (!VAN.has(he)) VAN.set(he, { uVan: { value: null }, uCo: { value: 0 }, uGuong: { value: -9 } }); return VAN.get(he); };
/** Chất liệu dùng chung cho lưới gộp và lưới rời. Mọi thông số riêng của mảnh đi qua một số vP */
export const chatLieu = (he, trong, v) => { const m = new THREE.MeshStandardMaterial({ color: v ? v.mau : '#ffffff', roughness: /noitang|giacquan|sau|nu/.test(he) ? .42 : .58, side: 2, transparent: trong, depthWrite: !trong }), van = vanCua(he), nor = he === 'xuong';
  m.defines = { ...m.defines, [nor ? 'VAN_NOI' : 'VAN_MAU']: 1 }; m.customProgramCacheKey = () => nor ? 'noi' : 'mau';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, van, chung, { uP: { value: v ? ma(v) : 0 } });
    s.vertexShader = 'flat varying float vP; flat varying float vLat; varying vec2 vT; uniform float uP;\n' + s.vertexShader.replace('#include <batching_vertex>', `#include <batching_vertex>
      vT = uv; vP = uP; vLat = 1.;
      #ifdef USE_BATCHING
      { int id = int(getIndirectIndex(gl_DrawID)), z = textureSize(batchingColorTexture, 0).x; vP = texelFetch(batchingColorTexture, ivec2(id % z, id / z), 0).a; vLat = determinant(mat3(batchingMatrix)) < 0. ? -1. : 1.; }
      #endif`);
    s.fragmentShader = 'flat varying float vP; flat varying float vLat; varying vec2 vT; uniform lowp sampler2DArray uVan; uniform float uCo, uGuong, uVien;\n' + s.fragmentShader
      .replace('#include <map_fragment>', `int mm = int(floor(vP)), st = mm / 256, lp = mm % 256 - 1; float trg = fract(vP); diffuseColor.a = trg > .001 ? trg : 1.;
        #ifdef VAN_MAU
        if (lp >= 0 && uCo > 0.) { vec2 t = float(lp) == uGuong ? 1. - abs(mod(vT, 2.) - 1.) : vT; diffuseColor.rgb *= texture(uVan, vec3(t, float(lp))).rgb; }
        #endif`)
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '(gl_FrontFacing ? 1.0 : - 1.0) * vLat'))
      .replace('#include <normal_fragment_maps>', `
        #ifdef VAN_NOI
        if (lp >= 0 && uCo > 0.) { vec3 e = -vViewPosition, q0 = dFdx(e), q1 = dFdy(e); vec2 a = dFdx(vT), b = dFdy(vT); vec3 u = cross(q1, normal), w = cross(normal, q0), T = u * a.x + w * b.x, B = u * a.y + w * b.y; float d = max(dot(T, T), dot(B, B)), k = d == 0. ? 0. : inversesqrt(d) * faceDirection;
          vec2 n2 = texture(uVan, vec3(vT, float(lp))).rg * 2. - 1.; float nz = sqrt(max(0., 1. - dot(n2, n2))); normal = normalize(T * k * n2.x - B * k * n2.y + normal * max(nz, .2)); }
        #endif`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += st == 1 ? vec3(.254, .144, 0.) : st == 2 ? vec3(.069, .036, 0.) : st == 3 ? vec3(.102, .007, 0.) : vec3(0.);')
      .replace('#include <opaque_fragment>', 'outgoingLight += vec3(.42, .82, .86) * uVien * pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.2) * diffuseColor.a;\n#include <opaque_fragment>'); };
  return m; };
async function napVan(he, van, guong, xong) { const nor = he === 'xuong', goc_ = nor ? 512 : he === 'co' ? 1024 : 512, co = NHE ? goc_ / 2 : goc_, n = van.reduce((s, v) => s + v[1], 0), k = nor ? 2 : 4, d = new Uint8Array(n * co * co * k), c = document.createElement('canvas'); c.width = c.height = co; const g = c.getContext('2d', { willReadFrequently: true }); let lop = 0;
  for (const [f, sl, cot] of van) { const a = new Image(); a.crossOrigin = "anonymous"; a.src = '/m/van/' + f; await a.decode(); for (let i = 0; i < sl; i++, lop++) { g.drawImage(a, i % cot * goc_, Math.floor(i / cot) * goc_, goc_, goc_, 0, 0, co, co); const p = g.getImageData(0, 0, co, co).data, o = lop * co * co * k; if (nor) for (let q = 0, w = o; q < p.length; q += 4) { d[w++] = p[q]; d[w++] = p[q + 1]; } else d.set(p, o); if (i % 3 === 2) await nghi(); } }
  const t = new THREE.DataArrayTexture(d, co, co, n); t.format = nor ? THREE.RGFormat : THREE.RGBAFormat; if (!nor) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = NHE ? 2 : 6; t.needsUpdate = true; t.onUpdate = () => { t.source.data.data = null; t.onUpdate = null; };
  const u = vanCua(he); u.uVan.value = t; u.uCo.value = 1; if (guong?.length) u.uGuong.value = guong[0]; xong(); }

// ---------- Lưới gộp của một hệ ----------
const _k = new THREE.Frustum(), _m = new THREE.Matrix4(), _c = new THREE.Color();
export const may = { f: 1000, dong: false, goi: () => {}, can: () => {} };
const chiSo = g => { const n = g.attributes.position.count; if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); return n; };
class Lo {
  constructor(he) { this.he = he; this.ds = []; this.day = false; this.nhom = new THREE.Group(); goc.add(this.nhom); }
  /** Ghép mọi lưới (bản nhẹ, rồi bản đầy đủ nếu có) vào một bộ đệm */
  dung(day) { const G = [], thu = new Map(), them = g => { if (!thu.has(g)) { thu.set(g, G.length); G.push(g); } return thu.get(g); }; for (const x of this.ds) { x.a = them(x.o.geometry); x.b = day ? them(day.get(x.o.geometry)) : -1; }
    let nv = 0, ni = 0; for (const g of G) { nv += chiSo(g); ni += g.index.count; } const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), U = new Float32Array(nv * 2), I = new Uint32Array(ni); this.bd = new Uint32Array(G.length); this.sl = new Uint32Array(G.length); let v = 0, i = 0;
    G.forEach((g, q) => { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, x = g.index.array, c = p.count; P.set(p.array.subarray(0, c * 3), v * 3); U.set(u.array.subarray(0, c * 2), v * 2); const na = n.array, h = na instanceof Float32Array ? 127 : 127 / (n.normalized ? 2 ** (na.BYTES_PER_ELEMENT * 8 - 1) - 1 : 1), b = n.itemSize; for (let j = 0; j < c; j++) { N[(v + j) * 4] = na[j * b] * h; N[(v + j) * 4 + 1] = na[j * b + 1] * h; N[(v + j) * 4 + 2] = na[j * b + 2] * h; } for (let j = 0; j < x.length; j++) I[i + j] = x[j] + v; this.bd[q] = i * 4; this.sl[q] = x.length; v += c; i += x.length; });
    const g = new THREE.BufferGeometry(), at = (a, k, z) => { const b = new THREE.BufferAttribute(a, k, z); b.onUpload(function () { this.array = null; }); return b; }; g.setAttribute('position', at(P, 3)); g.setAttribute('normal', at(N, 4, true)); g.setAttribute('uv', at(U, 2)); g.setIndex(at(I, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9); g.boundingBox = new THREE.Box3();
    const cu = this.g; this.g = g; if (!this.dac) { this.dac = this.tao(false); this.trong = this.tao(true); } this.dac.geometry = this.trong.geometry = g; cu?.dispose(); this.day = !!day; this.sua = true; }
  tao(trong) { const n = this.ds.length, b = new THREE.BatchedMesh(n, 3, 3, chatLieu(this.he, trong)); b._initColorsTexture(); b.frustumCulled = false; b.renderOrder = trong ? 2 : 0; b.userData.lo = this; this.ds.forEach((x, i) => x.o.matrixWorld.toArray(b._matricesTexture.image.data, i * 16)); b._matricesTexture.needsUpdate = true; b.onBeforeRender = (r, c, cam) => this.xep(b, cam, trong); this.nhom.add(b); return b; }
  /** Dời từng mảnh đi một đoạn, f trả về véctơ hoặc null */
  doi(f) { let sua = false; this.ds.forEach((x, i) => { const d = f(x.it), a = d ? d.x : 0, b = d ? d.y : 0, c = d ? d.z : 0, o = x.d ||= [0, 0, 0]; if (o[0] === a && o[1] === b && o[2] === c) return; x.x += a - o[0]; x.y += b - o[1]; x.z += c - o[2]; x.d = [a, b, c]; sua = true; const e = x.o.matrixWorld.elements; for (const t of [this.dac, this.trong]) { const D = t._matricesTexture.image.data; D[i * 16 + 12] = e[12] + a; D[i * 16 + 13] = e[13] + b; D[i * 16 + 14] = e[14] + c; } }); if (sua) { this.dac._matricesTexture.needsUpdate = true; this.trong._matricesTexture.needsUpdate = true; } }
  /** Chép trạng thái hiện, màu của từng mảnh sang ảnh thông số */
  dong() { let sua = this.sua; this.sua = false; const D = this.dac._colorsTexture.image.data, T = this.trong._colorsTexture.image.data; let doi = sua; this.hienDac = []; this.hienTrong = []; this.tong = 0; this.ds.forEach((x, i) => { const v = x.o.material; if (sua || x.v !== v) { x.v = v; doi = true; _c.copy(v.mau); for (const Z of [D, T]) { Z[i * 4] = _c.r; Z[i * 4 + 1] = _c.g; Z[i * 4 + 2] = _c.b; Z[i * 4 + 3] = ma(v); } } if (x.o.visible) this.tong += this.sl[x.b >= 0 ? x.b : x.a] / 3, (v.op > 0 ? this.hienTrong : this.hienDac).push(i); }); if (doi) { this.dac._colorsTexture.needsUpdate = true; this.trong._colorsTexture.needsUpdate = true; } this.dac.visible = this.hienDac.length > 0; this.trong.visible = this.hienTrong.length > 0; }
  /** Bỏ mảnh ngoài khung, chọn bản nhẹ hay đầy đủ theo sai số trên màn hình, xếp gần trước xa sau */
  xep(b, cam, trong) { const ds = trong ? this.hienTrong : this.hienDac, e = _m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _k.setFromProjectionMatrix(e); const w = cam.matrixWorld.elements, cx = w[12], cy = w[13], cz = w[14], pl = _k.planes, ng = (may.dong && !may.it ? 2.2 : 1) / may.f, ra = []; let can = false;
    for (const i of ds) { const x = this.ds[i]; let ngoai = false; for (let p = 0; p < 6; p++) { const q = pl[p], n = q.normal; if (n.x * x.x + n.y * x.y + n.z * x.z + q.constant < -x.r) { ngoai = true; break; } } if (ngoai) continue; const d = Math.hypot(x.x - cx, x.y - cy, x.z - cz), gan = Math.max(.01, d - x.r); let k = x.a; if (x.e > ng * gan) { if (x.b >= 0) k = x.b; else can = true; } ra.push([trong ? -d : d, i, k]); }
    ra.sort((p, q) => p[0] - q[0]); const S = b._multiDrawStarts, C = b._multiDrawCounts, X = b._indirectTexture.image.data; for (let j = 0; j < ra.length; j++) { S[j] = this.bd[ra[j][2]]; C[j] = this.sl[ra[j][2]]; X[j] = ra[j][1]; } b._indirectTexture.needsUpdate = true; b._multiDrawCount = ra.length; this.tg = ra.reduce((s, q) => s + this.sl[q[2]] / 3, 0); if (can && !this.day) may.can(this.he); }
}
const luoiCua = o => { const l = []; o.traverse(q => { if (q.isMesh) l.push(q); }); return l; };
const nutCua = g => { const n = []; g.scene.traverse(o => { if (o.userData.g !== undefined && !(o.parent?.userData.g !== undefined)) n.push(o); }); return n; };

export async function napHe(he, M, tien) {
  const [buf, sm] = await Promise.all([doc(`/m/nhe/${he}.glb`, M.kb0, tien), he === 'sau' ? fetch('/m/sau.json').then(r => r.json()) : null]); if (sm) Object.assign(SAU, sm); const g = await giaiMa(buf);
  const nen = HE.find(x => x[0] === he)[2], kho = new Map(), lo = new Lo(he); LO.set(he, lo);
  const vatLieu = (m, ten) => { const lop = +(/^L(-?\d+)/.exec(m.name)?.[1] ?? -1), rieng = he === 'sau' ? SAU[ten]?.mau : MAU.find(([r]) => r.test(ten) && /noitang|giacquan|nao|bachhuyet|nu/.test(he))?.[1], mau = lop >= 0 && /^(co|mac)$/.test(he) ? '#ffffff' : he === 'xuong' && /costal cart|xiphoid|fibrosus/i.test(ten) ? '#bcd3d2' : lop >= 0 && he === 'xuong' ? '#efe2cf' : rieng || (he === 'co' ? '#ded5c8' : nen); const trong = he !== 'sau' && (RONG.test(ten) && !/xuong|co|nao/.test(he) || /dura|falx|tentor/i.test(ten)) ? .32 : he === 'sau' ? SAU[ten]?.op || 0 : TRONG[he] || 0; const k = lop + mau + trong; if (!kho.has(k)) kho.set(k, kieu(mau, lop, trong, 0, he)); return kho.get(k); };
  g.scene.updateMatrixWorld(true);
  for (const o of nutCua(g)) { const en = (o.userData.name || o.name).replace(/\.\d{3}$/, ''), { g: guong, b, e } = o.userData, luoi = luoiCua(o), vi = he === 'sau' ? SAU[en]?.v : TEN[en];
    const tao = (ben, lat) => { const it = { id: ++so, en, vi, he, ben, luoi: [], hop: new THREE.Box3() }; luoi.forEach((q, z) => { const m = new THREE.Mesh(q.geometry, null); m.matrixAutoUpdate = false; m.matrix.copy(q.matrixWorld); if (lat) m.matrix.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); m.userData.it = it; m.material = m.userData.vl = vatLieu(q.material, en); m.matrixWorld.copy(m.matrix); q.geometry.computeBoundingSphere(); q.geometry.computeBoundingBox(); it.hop.union(q.geometry.boundingBox.clone().applyMatrix4(m.matrix)); it.luoi.push(m); const s = q.geometry.boundingSphere.clone().applyMatrix4(m.matrix); lo.ds.push({ o: m, it, x: s.center.x, y: s.center.y, z: s.center.z, r: s.radius, e: (e?.[z] || 0) * 1e-4, v: null }); }); DS.push(it); };
    if (guong) { tao('phải', 0); tao('trái', 1); } else tao(b === 'l' ? 'trái' : b === 'r' ? 'phải' : '', 0); }
  lo.dung(); lo.dong(); if (M.van) napVan(he, M.van, M.guong, () => may.goi()).catch(e => console.warn('ảnh vân', he, e)); return lo;
}
/** Nạp bản đầy đủ khi nhìn gần */
const dangDay = new Map(); export const napDay = (he, M) => { if (!dangDay.has(he)) dangDay.set(he, (async () => { const lo = LO.get(he), g = await giaiMa(await doc(`/m/${he}.glb`, M.kb)); await nghi(); const nhe = [...new Set(lo.ds.map(x => x.o.geometry))], day = nutCua(g).flatMap(luoiCua).map(q => q.geometry); if (nhe.length !== day.length) throw new Error('lệch số mảnh ' + he); lo.dung(new Map(nhe.map((a, i) => [a, day[i]]))); may.goi(); })().catch(e => console.warn('bản đầy đủ', e))); return dangDay.get(he); };

/** Dựng lại bộ đệm và ảnh vân sau khi trình duyệt trả lại ngữ cảnh đồ họa. Bản đầy đủ sẽ tự nạp lại khi nhìn gần */
export const phucHoi = MUC => { dangDay.clear(); for (const [he, lo] of LO) { lo.dung(); const M = MUC[he], u = vanCua(he); u.uVan.value = null; u.uCo.value = 0; if (M?.van) napVan(he, M.van, M.guong, () => may.goi()).catch(e => console.warn('ảnh vân', he, e)); } };

// ---------- Nhận biết cấu trúc: vẽ ảnh mã cho một ô nhỏ quanh điểm chạm ----------
const rt = new THREE.WebGLRenderTarget(9, 9), nenMa = new THREE.Scene(), vlMa = new THREE.ShaderMaterial({ side: 2, uniforms: { goc: { value: 0 } }, vertexShader: '#include <batching_pars_vertex>\nuniform int goc; flat varying int vI; void main(){ int id = int(getIndirectIndex(gl_DrawID)); vI = id; mat4 m = getBatchingMatrix(float(id)); gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }', fragmentShader: 'uniform int goc; flat varying int vI; void main(){ int v = vI + goc; gl_FragColor = vec4(float(v & 255) / 255., float(v >> 8) / 255., 1., 1.); }' });
export function chamVao(r, cam, w, h, x, y) {
  if (may.mat || r.getContext().isContextLost()) return null;
  const thu = [], cat_ = [], tra = []; let n = 0; for (const lo of LO.values()) { if (!lo.nhom.visible) continue; lo.dong(); for (const b of [lo.dac, lo.trong]) { cat_.push([b, b.material]); const v = vlMa.clone(); v.uniforms.goc.value = n; b.material = v; thu.push(v); } tra.push([n, lo]); n += lo.ds.length; }
  const cha = goc.parent, c = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(); cam.setViewOffset(w, h, x - 4, y - 4, 9, 9); nenMa.add(goc); r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(nenMa, cam);
  const px = new Uint8Array(324); r.readRenderTargetPixels(rt, 0, 0, 9, 9, px); r.setRenderTarget(null); r.setClearColor(c, a); cam.clearViewOffset(); cha.add(goc); cat_.forEach(([b, m]) => { b.material = m; }); thu.forEach(v => v.dispose());
  const xa = i => Math.hypot(i % 9 - 4, (i / 9 | 0) - 4); for (const i of [...Array(81).keys()].sort((p, q) => xa(p) - xa(q))) if (px[i * 4 + 2]) { const v = px[i * 4] | px[i * 4 + 1] << 8, t = tra.findLast(q => q[0] <= v); return t[1].ds[v - t[0]].it; } return null;
}
