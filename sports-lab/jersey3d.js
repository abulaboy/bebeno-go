import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_PATHS = {
  basketball: 'assets/models/basketball_jersey.glb',
  baseball: 'assets/models/baseball_jersey.glb',
  football: 'assets/models/football_jersey.glb',
  hockey: 'assets/models/hockey_jersey.glb',
  others: 'assets/models/others_jersey.glb'
};

const loader = new GLTFLoader();
const modelCache = new Map();
const imageCache = new Map();

let renderer = null;
let scene = null;
let camera = null;
let rimLight = null;
let keyLight = null;
let pivotGroup = null;
let currentMountEl = null;
let resizeObs = null;
let fabricBumpTex = null;
let webglBroken = false;
let activeJobId = 0;

function ensureFabricBump() {
  if (fabricBumpTex) return fabricBumpTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  // Micro athletic mesh weave pattern
  for (let y = 0; y < 128; y += 4) {
    for (let x = 0; x < 128; x += 4) {
      const alt = ((x + y) / 4) % 2 === 0;
      ctx.fillStyle = alt ? '#9e9e9e' : '#656565';
      ctx.fillRect(x, y, 2, 2);
      ctx.fillStyle = alt ? '#747474' : '#8f8f8f';
      ctx.fillRect(x + 2, y + 2, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 20);
  fabricBumpTex = tex;
  return tex;
}

function ensureRenderer() {
  if (webglBroken) return null;
  if (renderer) return renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.className = 'uni-webgl-canvas';
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;pointer-events:none;';

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(32, 0.72, 0.1, 20);
    camera.position.set(0, 0.04, 3.65);

    // 3-Point Stadium Lighting + Floor Bounce + Team Accent Rim Light
    const hemi = new THREE.HemisphereLight(0xf6f8ff, 0x222a3a, 1.15);
    scene.add(hemi);

    keyLight = new THREE.DirectionalLight(0xfffaf0, 1.55);
    keyLight.position.set(2.4, 3.2, 4.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xaad4ff, 0.72);
    fillLight.position.set(-3.0, 1.2, 2.2);
    scene.add(fillLight);

    rimLight = new THREE.DirectionalLight(0xff5a1f, 1.25);
    rimLight.position.set(-1.6, 2.0, -3.5);
    scene.add(rimLight);

    const backFill = new THREE.DirectionalLight(0xffffff, 0.65);
    backFill.position.set(1.8, 0.8, -3.2);
    scene.add(backFill);

    pivotGroup = new THREE.Group();
    scene.add(pivotGroup);

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
    return renderer;
  } catch (err) {
    webglBroken = true;
    return null;
  }
}

function loadImage(url) {
  if (!url) return Promise.resolve(null);
  if (imageCache.has(url)) return imageCache.get(url);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  imageCache.set(url, p);
  return p;
}

function loadBaseModel(sport) {
  const key = MODEL_PATHS[sport] ? sport : 'others';
  if (modelCache.has(key)) return modelCache.get(key);
  const p = new Promise((resolve, reject) => {
    loader.load(
      MODEL_PATHS[key],
      (gltf) => resolve(gltf.scene),
      undefined,
      (err) => reject(err)
    );
  });
  modelCache.set(key, p);
  return p;
}

function colorDist(r1, g1, b1, r2, g2, b2) {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Extracts a clean, tight-cropped jersey front texture using border Flood-Fill background segmentation
 * so studio gray gradients & drop shadows are 100% excluded from the bounding box and UV texture!
 */
function extractJerseyPanel(img, region, sport) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;

  let sx = 0, sw = iw;
  if (region === 'left') {
    sx = 0;
    sw = Math.floor(iw * 0.5);
  } else if (region === 'right') {
    sx = Math.floor(iw * 0.5);
    sw = iw - sx;
  }

  // Analysis buffer
  const aw = 240;
  const ah = Math.max(140, Math.round((ih / sw) * aw));
  const ac = document.createElement('canvas');
  ac.width = aw;
  ac.height = ah;
  const actx = ac.getContext('2d', { willReadFrequently: true });
  actx.drawImage(img, sx, 0, sw, ih, 0, 0, aw, ah);
  const data = actx.getImageData(0, 0, aw, ah).data;

  // Estimate studio backdrop color from top & bottom corners
  const cornerPts = [[3, 3], [aw - 4, 3], [3, ah - 4], [aw - 4, ah - 4]];
  let br = 0, bg = 0, bb = 0;
  for (const [px, py] of cornerPts) {
    const k = (py * aw + px) * 4;
    br += data[k]; bg += data[k + 1]; bb += data[k + 2];
  }
  br /= 4; bg /= 4; bb /= 4;
  const bgLum = 0.299 * br + 0.587 * bg + 0.114 * bb;

  // Flood-fill from all 4 outer borders through low-saturation studio backdrop pixels
  const isBg = new Uint8Array(aw * ah);
  const queue = new Int32Array(aw * ah);
  let qHead = 0, qTail = 0;

  function looksLikeStudioBg(idx4, refR, refG, refB) {
    const r = data[idx4], g = data[idx4 + 1], b = data[idx4 + 2];
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const dCorner = colorDist(r, g, b, br, bg, bb);
    const dStep = colorDist(r, g, b, refR, refG, refB);
    // Studio backdrop is neutral gray/white with smooth lighting gradient & soft floor shadow
    if (sat > 18) return false;
    if (dStep > 24) return false;
    if (dCorner < 72) return true;
    if (bgLum < 165 && lum < bgLum + 48 && lum > bgLum - 68 && sat <= 14) return true;
    if (bgLum >= 165 && lum > bgLum - 56 && sat <= 14) return true;
    return false;
  }

  function pushBorder(x, y) {
    const p = y * aw + x;
    if (isBg[p]) return;
    const k = p * 4;
    if (colorDist(data[k], data[k + 1], data[k + 2], br, bg, bb) < 62) {
      isBg[p] = 1;
      queue[qTail++] = p;
    }
  }
  for (let x = 0; x < aw; x++) { pushBorder(x, 0); pushBorder(x, ah - 1); }
  for (let y = 0; y < ah; y++) { pushBorder(0, y); pushBorder(aw - 1, y); }

  const dirs = [-1, 1, -aw, aw];
  while (qHead < qTail) {
    const p = queue[qHead++];
    const px = p % aw;
    const py = (p - px) / aw;
    const pk = p * 4;
    const pr = data[pk], pg = data[pk + 1], pb = data[pk + 2];
    for (let d = 0; d < 4; d++) {
      const np = p + dirs[d];
      if (np < 0 || np >= aw * ah || isBg[np]) continue;
      const nx = np % aw;
      const ny = (np - nx) / aw;
      if (Math.abs(nx - px) + Math.abs(ny - py) !== 1) continue;
      if (looksLikeStudioBg(np * 4, pr, pg, pb)) {
        isBg[np] = 1;
        queue[qTail++] = np;
      }
    }
  }

  // Compute tight foreground bounding box using row/col density (ignores stray 1-2px shadow specks)
  const rowCnt = new Int32Array(ah);
  const colCnt = new Int32Array(aw);
  let fgCount = 0;
  for (let y = 2; y < ah - 2; y++) {
    for (let x = 2; x < aw - 2; x++) {
      if (!isBg[y * aw + x]) {
        rowCnt[y]++;
        colCnt[x]++;
        fgCount++;
      }
    }
  }

  let minX = aw, maxX = 0, minY = ah, maxY = 0;
  const minRowPx = Math.max(8, Math.floor(aw * 0.06));
  const minColPx = Math.max(8, Math.floor(ah * 0.06));
  for (let y = 2; y < ah - 2; y++) {
    if (rowCnt[y] >= minRowPx) {
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  for (let x = 2; x < aw - 2; x++) {
    if (colCnt[x] >= minColPx) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
  }

  // Fallback if segmentation failed
  if (fgCount < aw * ah * 0.08 || maxX <= minX + 20 || maxY <= minY + 20) {
    minX = Math.floor(aw * 0.12);
    maxX = Math.floor(aw * 0.88);
    minY = Math.floor(ah * 0.12);
    maxY = Math.floor(ah * 0.88);
  }

  // Full-kit basketball image (jersey + shorts, like 000_BBG): isolate upper jersey top
  const boxH = maxY - minY;
  const boxW = maxX - minX;
  if (sport === 'basketball' && boxH / Math.max(1, boxW) > 1.36) {
    maxY = Math.min(maxY, Math.round(minY + boxH * 0.65));
  }

  // Pick true base fabric color by taking median RGB of clean lower-chest pixels (avoids darkening from chest letters/numbers!)
  const rs = [], gs = [], bs = [];
  const cx0 = Math.round(minX + (maxX - minX) * 0.22);
  const cx1 = Math.round(minX + (maxX - minX) * 0.78);
  const cy0 = Math.round(minY + (maxY - minY) * 0.76);
  const cy1 = Math.round(minY + (maxY - minY) * 0.92);
  for (let y = cy0; y <= cy1; y += 2) {
    for (let x = cx0; x <= cx1; x += 2) {
      if (!isBg[y * aw + x]) {
        const k = (y * aw + x) * 4;
        rs.push(data[k]); gs.push(data[k + 1]); bs.push(data[k + 2]);
      }
    }
  }
  rs.sort((a, b) => a - b); gs.sort((a, b) => a - b); bs.sort((a, b) => a - b);
  const mid = Math.floor(rs.length * 0.55);
  const domRGB = rs.length > 0 ? [rs[mid], gs[mid], bs[mid]] : [30, 42, 68];

  // Slight 1.5% inset crop so outer silhouette pixels never sample studio gray border
  const padX = (maxX - minX) * 0.015;
  const padY = (maxY - minY) * 0.015;
  const cropX = sx + ((minX + padX) / aw) * sw;
  const cropY = ((minY + padY) / ah) * ih;
  const cropW = Math.max(16, ((maxX - minX - padX * 2) / aw) * sw);
  const cropH = Math.max(16, ((maxY - minY - padY * 2) / ah) * ih);

  // Build high-res 768x768 UV texture + alpha mask from the flood-fill mask!
  const outSize = 768;
  const outC = document.createElement('canvas');
  outC.width = outSize;
  outC.height = outSize;
  const octx = outC.getContext('2d', { willReadFrequently: true });
  octx.fillStyle = `rgb(${domRGB[0]},${domRGB[1]},${domRGB[2]})`;
  octx.fillRect(0, 0, outSize, outSize);
  octx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, outSize, outSize);

  // Replace any remaining studio-background pixels inside crop box (e.g. neck hole & underarm corners)
  // with dominant fabric color so seams & sleeve edges stay 100% pure jersey color!
  const imgData = octx.getImageData(0, 0, outSize, outSize);
  const px = imgData.data;
  const cwA = Math.max(1, maxX - minX - padX * 2);
  const chA = Math.max(1, maxY - minY - padY * 2);
  for (let y = 0; y < outSize; y++) {
    const ay = Math.min(ah - 1, Math.max(0, Math.round(minY + padY + (y / outSize) * chA)));
    const rowOff = ay * aw;
    for (let x = 0; x < outSize; x++) {
      const ax = Math.min(aw - 1, Math.max(0, Math.round(minX + padX + (x / outSize) * cwA)));
      if (isBg[rowOff + ax]) {
        const k = (y * outSize + x) * 4;
        px[k] = domRGB[0];
        px[k + 1] = domRGB[1];
        px[k + 2] = domRGB[2];
      }
    }
  }
  octx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(outC);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  tex.needsUpdate = true;

  return { texture: tex, domRGB, canvas: outC };
}

/**
 * Dynamically generates a rich team back-of-jersey texture that INHERITS the front jersey's real design DNA:
 *   - Mirrors the front jersey's side panels, sleeves, stripes, and hem trim seamlessly onto the back
 *   - Tiles clean lower-fabric pattern (e.g. baseball pinstripes / woven texture) across the back center
 *   - Draws crisp arched/bold team nameplate + double-outlined athletic jersey number + collar emblem!
 */
function buildBackTexture(frontPanel, team, accentHex, logoImg) {
  const domRGB = frontPanel.domRGB;
  const frontCanvas = frontPanel.canvas;
  const size = 768;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const [r, g, b] = domRGB;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const isLight = lum > 0.56;
  const ink = isLight ? '#141926' : '#f7f4ec';
  const accent = accentHex || '#ff5a1f';

  // 1) Start with mirrored front jersey so sleeves, side-panel trim, collar stripes & hem stripes wrap 100% seamlessly!
  ctx.save();
  ctx.translate(size, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(frontCanvas, 0, 0, size, size);
  ctx.restore();

  // 2) Cleanly cover the mirrored front chest wordmark/number area with real fabric sampled from lower-mid torso
  //    (so pinstripes/woven texture remain intact while removing reversed chest text!)
  const patchC = document.createElement('canvas');
  patchC.width = size;
  patchC.height = size;
  const pctx = patchC.getContext('2d');
  // Base fabric fill + subtle horizontal cylindrical shading
  const grad = pctx.createLinearGradient(0, 0, size, 0);
  const darkSide = `rgb(${Math.max(0, r - 18)},${Math.max(0, g - 18)},${Math.max(0, b - 18)})`;
  const midBase = `rgb(${r},${g},${b})`;
  grad.addColorStop(0, darkSide);
  grad.addColorStop(0.22, midBase);
  grad.addColorStop(0.78, midBase);
  grad.addColorStop(1, darkSide);
  pctx.fillStyle = grad;
  pctx.fillRect(0, 0, size, size);

  // Scan lower torso (y = 76%..93%) to find the cleanest fabric strip (closest to domRGB, avoiding big front numbers!)
  const fData = frontCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, size, size).data;
  const sampleX0 = Math.floor(size * 0.28);
  const sampleX1 = Math.floor(size * 0.72);
  let bestY = Math.floor(size * 0.86);
  let bestErr = 1e9;
  for (let candY = Math.floor(size * 0.76); candY <= Math.floor(size * 0.92); candY += 8) {
    let err = 0, cnt = 0;
    for (let x = sampleX0; x < sampleX1; x += 6) {
      const k = (candY * size + x) * 4;
      const d = colorDist(fData[k], fData[k + 1], fData[k + 2], r, g, b);
      err += d;
      cnt++;
    }
    const avgErr = err / Math.max(1, cnt);
    if (avgErr < bestErr) {
      bestErr = avgErr;
      bestY = candY;
    }
  }

  // Only tile sampled fabric strip if it's truly clean fabric (low variance from domRGB, e.g. pinstripes/weave, NOT numbers)
  const stripH = 26;
  if (bestErr < 26) {
    pctx.globalAlpha = 0.55;
    for (let yy = 0; yy < size; yy += stripH) {
      pctx.drawImage(frontCanvas, Math.floor(size * 0.20), Math.max(0, bestY - 12), Math.floor(size * 0.60), stripH, Math.floor(size * 0.20), yy, Math.floor(size * 0.60), stripH);
    }
    pctx.globalAlpha = 1.0;
  }

  // Feather the patch onto the central chest/back region so it blends seamlessly with shoulders & side trims
  const maskX = Math.floor(size * 0.20);
  const maskW = Math.floor(size * 0.60);
  const maskY = Math.floor(size * 0.14);
  const maskH = Math.floor(size * 0.82);
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.drawImage(patchC, maskX, maskY, maskW, maskH, maskX, maskY, maskW, maskH);
  ctx.filter = 'none';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(maskX + 12, maskY + 12, maskW - 24, maskH - 24, 32) : ctx.rect(maskX + 12, maskY + 12, maskW - 24, maskH - 24);
  ctx.clip();
  ctx.drawImage(patchC, 0, 0);
  ctx.restore();

  // Subtle athletic mesh dots over central back
  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)';
  for (let y = maskY; y < maskY + maskH; y += 8) {
    for (let x = maskX + (y % 16 === 0 ? 0 : 4); x < maskX + maskW; x += 8) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 3) Collar emblem badge at upper back
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, 134, 28, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.14)';
    ctx.fillRect(size / 2 - 28, 106, 56, 56);
    ctx.drawImage(logoImg, size / 2 - 24, 110, 48, 48);
    ctx.restore();
  }

  // 4) Team Nameplate (bold uppercase English city or code)
  const rawCity = (team && team.city && (team.city.en || team.city.zh)) || '';
  const cleanName = (rawCity && /^[A-Za-z\s'-]+$/.test(rawCity) ? rawCity : (team && team.code) || 'BEBENO').toUpperCase().slice(0, 12);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 50px "Anek Latin", "Arial Black", system-ui, sans-serif';
  ctx.lineWidth = 8;
  ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.65)';
  ctx.strokeText(cleanName, size / 2, 224);
  ctx.fillStyle = ink;
  ctx.fillText(cleanName, size / 2, 224);

  // 5) Big Athletic Back Number with double-layer outline
  let numStr = String((team && team.number) || '07').replace(/\D/g, '');
  if (!numStr || numStr === '000') numStr = '07';
  else numStr = String(parseInt(numStr, 10)).padStart(2, '0');
  ctx.font = '900 245px "Anek Latin", "Impact", "Arial Black", sans-serif';
  ctx.lineWidth = 18;
  ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.7)';
  ctx.strokeText(numStr, size / 2, 428);
  ctx.lineWidth = 10;
  ctx.strokeStyle = accent;
  ctx.strokeText(numStr, size / 2, 428);
  ctx.fillStyle = ink;
  ctx.fillText(numStr, size / 2, 428);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  tex.needsUpdate = true;
  return tex;
}

function disposeGroup(grp) {
  while (grp.children.length > 0) {
    const ch = grp.children[0];
    grp.remove(ch);
    ch.traverse((node) => {
      if (node.isMesh && node.material) {
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach((m) => {
          if (m.map && m.map !== fabricBumpTex) m.map.dispose();
          m.dispose();
        });
      }
    });
  }
}

function buildClonedJersey(baseScene, frontTex, backTex, domRGB) {
  const clone = baseScene.clone(true);
  const bump = ensureFabricBump();
  const innerColor = new THREE.Color(
    Math.max(0.03, (domRGB[0] / 255) * 0.28),
    Math.max(0.03, (domRGB[1] / 255) * 0.28),
    Math.max(0.05, (domRGB[2] / 255) * 0.30)
  );

  clone.traverse((node) => {
    if (!node.isMesh) return;
    const matName = node.material ? node.material.name : '';
    if (matName === 'mat_front') {
      node.material = new THREE.MeshStandardMaterial({
        map: frontTex,
        bumpMap: bump,
        bumpScale: 0.008,
        roughness: 0.72,
        metalness: 0.04,
        side: THREE.FrontSide
      });
    } else if (matName === 'mat_back') {
      node.material = new THREE.MeshStandardMaterial({
        map: backTex,
        bumpMap: bump,
        bumpScale: 0.008,
        roughness: 0.75,
        metalness: 0.04,
        side: THREE.FrontSide
      });
    } else {
      node.material = new THREE.MeshStandardMaterial({
        color: innerColor,
        roughness: 0.92,
        metalness: 0.02,
        side: THREE.DoubleSide
      });
    }
  });
  return clone;
}

function syncSize() {
  if (!renderer || !camera || !currentMountEl) return;
  const w = currentMountEl.clientWidth || 280;
  const h = currentMountEl.clientHeight || 380;
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
}

async function mount(container, team, kitMode, accentHex) {
  const jobId = ++activeJobId;
  const r = ensureRenderer();
  if (!r || !container || !team) return false;

  currentMountEl = container;
  if (renderer.domElement.parentNode !== container) {
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
  }
  syncSize();
  if (resizeObs) resizeObs.disconnect();
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => syncSize());
    resizeObs.observe(container);
  }

  if (rimLight && accentHex) {
    try { rimLight.color.set(accentHex); } catch (_) {}
  }

  const a = team.assets || {};
  const sport = team.sport || 'others';
  const isFrontBackPair = team.id === '000_BBB';
  const hrUrl = a.jersey_home_road || '';
  const hrBackUrl = a.jersey_home_road_back || a.jersey_back || '';
  const thUrl = a.jersey_theme_01 || '';
  const logoUrl = a.logo_primary || a.logo_cap || '';

  try {
    const [baseScene, mainImg, logoImg, customBackImg] = await Promise.all([
      loadBaseModel(sport),
      loadImage(kitMode === 'theme' && thUrl ? thUrl : (hrUrl || thUrl)),
      loadImage(logoUrl),
      loadImage(hrBackUrl)
    ]);

    if (jobId !== activeJobId) return false; // Superseded by a newer team/kit switch
    if (!baseScene || !mainImg) return false;

    disposeGroup(pivotGroup);

    if (kitMode === 'dual' && hrUrl) {
      // Side-by-side dual 3D jerseys (Home on Left, Road on Right!)
      const leftPanel = extractJerseyPanel(mainImg, 'left', sport);
      const rightPanel = extractJerseyPanel(mainImg, 'right', sport);
      const hasDualBack = Boolean(customBackImg && a.jersey_home_road_back);
      const leftBack = hasDualBack
        ? extractJerseyPanel(customBackImg, 'left', sport).texture
        : (isFrontBackPair ? rightPanel.texture.clone() : buildBackTexture(leftPanel, team, accentHex, logoImg));
      const rightBack = hasDualBack
        ? extractJerseyPanel(customBackImg, 'right', sport).texture
        : (isFrontBackPair ? leftPanel.texture.clone() : buildBackTexture(rightPanel, team, accentHex, logoImg));

      const jHome = buildClonedJersey(baseScene, leftPanel.texture, leftBack, leftPanel.domRGB);
      const jRoad = buildClonedJersey(baseScene, rightPanel.texture, rightBack, rightPanel.domRGB);

      const isWideSport = sport === 'baseball' || sport === 'hockey' || sport === 'football' || sport === 'others';
      const offset = isWideSport ? 0.88 : 0.66;
      const sc = isWideSport ? 0.78 : 0.86;
      jHome.position.set(-offset, 0, 0);
      jRoad.position.set(offset, 0, 0);
      jHome.scale.setScalar(sc);
      jRoad.scale.setScalar(sc);
      pivotGroup.add(jHome);
      pivotGroup.add(jRoad);
      camera.position.set(0, 0.04, 4.35);
    } else {
      let region = 'full';
      if (kitMode === 'home' && hrUrl) region = 'left';
      else if (kitMode === 'road' && hrUrl) region = 'right';
      else if (kitMode === 'theme') region = 'full';

      const frontPanel = extractJerseyPanel(mainImg, region, sport);
      let backTex;
      if (customBackImg && (kitMode === 'home' || kitMode === 'road')) {
        const backRegion = a.jersey_home_road_back ? region : 'full';
        backTex = extractJerseyPanel(customBackImg, backRegion, sport).texture;
      } else if (isFrontBackPair && hrUrl && (kitMode === 'home' || kitMode === 'road')) {
        const oppRegion = kitMode === 'home' ? 'right' : 'left';
        backTex = extractJerseyPanel(mainImg, oppRegion, sport).texture;
      } else {
        backTex = buildBackTexture(frontPanel, team, accentHex, logoImg);
      }

      const jersey = buildClonedJersey(baseScene, frontPanel.texture, backTex, frontPanel.domRGB);
      const sc = sport === 'basketball' ? 1.06 : (sport === 'hockey' ? 0.94 : 1.0);
      jersey.scale.setScalar(sc);
      pivotGroup.add(jersey);
      camera.position.set(0, 0.04, 3.62);
    }

    syncSize();
    container.classList.add('is-webgl-ready');
    renderer.render(scene, camera);
    requestAnimationFrame(() => {
      if (jobId === activeJobId && renderer && scene && camera) {
        syncSize();
        renderer.render(scene, camera);
      }
    });
    return true;
  } catch (err) {
    console.warn('[BEBENO 3D Jersey] Fallback to 2.5D:', err);
    return false;
  }
}

function updateRotation(rxDeg, ryDeg) {
  if (!renderer || !scene || !camera || !pivotGroup || !currentMountEl) return;
  const rx = (rxDeg || 0) * Math.PI / 180;
  const ry = (ryDeg || 0) * Math.PI / 180;
  pivotGroup.rotation.x = rx;
  pivotGroup.rotation.y = ry;
  // Subtle floating hover animation
  pivotGroup.position.y = Math.sin(performance.now() * 0.0022) * 0.032;
  renderer.render(scene, camera);
}

function unmount() {
  activeJobId++;
  if (resizeObs) {
    resizeObs.disconnect();
    resizeObs = null;
  }
  currentMountEl = null;
}

window.BEBENO_JERSEY_3D = {
  mount,
  updateRotation,
  unmount,
  isSupported: () => !webglBroken
};
window.dispatchEvent(new CustomEvent('bebeno-jersey3d-ready'));
