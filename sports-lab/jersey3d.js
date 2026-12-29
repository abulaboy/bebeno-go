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

  // Dominant fabric color from lower-mid torso foreground pixels
  let dr = 0, dg = 0, db = 0, dc = 0;
  const cx0 = Math.round(minX + (maxX - minX) * 0.25);
  const cx1 = Math.round(minX + (maxX - minX) * 0.75);
  const cy0 = Math.round(minY + (maxY - minY) * 0.56);
  const cy1 = Math.round(minY + (maxY - minY) * 0.84);
  for (let y = cy0; y <= cy1; y += 2) {
    for (let x = cx0; x <= cx1; x += 2) {
      if (!isBg[y * aw + x]) {
        const k = (y * aw + x) * 4;
        dr += data[k]; dg += data[k + 1]; db += data[k + 2]; dc++;
      }
    }
  }
  const domRGB = dc > 0
    ? [Math.round(dr / dc), Math.round(dg / dc), Math.round(db / dc)]
    : [30, 42, 68];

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

  return { texture: tex, domRGB };
}

/**
 * Dynamically generates an authentic team back-of-jersey texture (city/code nameplate + large jersey number + collar trim + micro-mesh)
 * matching the exact fabric base color of the front jersey!
 */
function buildBackTexture(domRGB, team, accentHex, logoImg) {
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

  // Base fabric fill + subtle side shading
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  const darkSide = `rgb(${Math.max(0, r - 22)},${Math.max(0, g - 22)},${Math.max(0, b - 22)})`;
  const midBase = `rgb(${r},${g},${b})`;
  grad.addColorStop(0, darkSide);
  grad.addColorStop(0.18, midBase);
  grad.addColorStop(0.82, midBase);
  grad.addColorStop(1, darkSide);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle athletic mesh dots
  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.035)';
  for (let y = 0; y < size; y += 8) {
    for (let x = (y % 16 === 0 ? 0 : 4); x < size; x += 8) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Collar trim stripe along top neckline & hem accent stripe
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, size, 18);
  ctx.fillRect(0, size - 24, size, 10);

  // Small emblem badge at upper back collar
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, 118, 30, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(size / 2 - 30, 88, 60, 60);
    ctx.drawImage(logoImg, size / 2 - 26, 92, 52, 52);
    ctx.restore();
  }

  // Team Nameplate (uppercase English city or code)
  const rawCity = (team && team.city && (team.city.en || team.city.zh)) || '';
  const cleanName = (rawCity && /^[A-Za-z\s'-]+$/.test(rawCity) ? rawCity : (team && team.code) || 'BEBENO').toUpperCase().slice(0, 12);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 54px "Anek Latin", "Arial Black", system-ui, sans-serif';
  ctx.lineWidth = 7;
  ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.55)';
  ctx.strokeText(cleanName, size / 2, 224);
  ctx.fillStyle = ink;
  ctx.fillText(cleanName, size / 2, 224);

  // Big Athletic Jersey Number
  let numStr = String((team && team.number) || '07').replace(/\D/g, '');
  if (!numStr || numStr === '000') numStr = '07';
  else numStr = String(parseInt(numStr, 10)).padStart(2, '0');
  ctx.font = '900 250px "Anek Latin", "Impact", "Arial Black", sans-serif';
  ctx.lineWidth = 14;
  ctx.strokeStyle = accent;
  ctx.strokeText(numStr, size / 2, 435);
  ctx.fillStyle = ink;
  ctx.fillText(numStr, size / 2, 435);

  // Subtle BEBENO SPORTS authentic jock tag at bottom hem
  ctx.font = '800 18px "Anek Latin", system-ui, sans-serif';
  ctx.fillStyle = isLight ? 'rgba(20,25,38,0.45)' : 'rgba(247,244,236,0.45)';
  ctx.fillText('BEBENO SPORTS · AUTHENTIC', size / 2, size - 52);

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
  const thUrl = a.jersey_theme_01 || '';
  const logoUrl = a.logo_primary || a.logo_cap || '';

  try {
    const [baseScene, mainImg, logoImg] = await Promise.all([
      loadBaseModel(sport),
      loadImage(kitMode === 'theme' && thUrl ? thUrl : (hrUrl || thUrl)),
      loadImage(logoUrl)
    ]);

    if (jobId !== activeJobId) return false; // Superseded by a newer team/kit switch
    if (!baseScene || !mainImg) return false;

    disposeGroup(pivotGroup);

    if (kitMode === 'dual' && hrUrl) {
      // Side-by-side dual 3D jerseys (Home on Left, Road on Right!)
      const leftPanel = extractJerseyPanel(mainImg, 'left', sport);
      const rightPanel = extractJerseyPanel(mainImg, 'right', sport);
      const leftBack = isFrontBackPair
        ? rightPanel.texture.clone()
        : buildBackTexture(leftPanel.domRGB, team, accentHex, logoImg);
      const rightBack = isFrontBackPair
        ? leftPanel.texture.clone()
        : buildBackTexture(rightPanel.domRGB, team, accentHex, logoImg);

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
      if (isFrontBackPair && hrUrl && (kitMode === 'home' || kitMode === 'road')) {
        const oppRegion = kitMode === 'home' ? 'right' : 'left';
        backTex = extractJerseyPanel(mainImg, oppRegion, sport).texture;
      } else {
        backTex = buildBackTexture(frontPanel.domRGB, team, accentHex, logoImg);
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
