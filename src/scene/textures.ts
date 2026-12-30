import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export interface ProceduralTextures {
  hullPanel: THREE.CanvasTexture;
  goldFoil: THREE.CanvasTexture;
  solarCell: THREE.CanvasTexture;
  radiatorRibs: THREE.CanvasTexture;
  hazardStripe: THREE.CanvasTexture;
  tpsTiles: THREE.CanvasTexture;
  planetEarth: THREE.Texture;
  planetEarthClouds: THREE.Texture;
  planetEarthNormal: THREE.Texture;
  planetEarthSpecular: THREE.Texture;
  planetMoon: THREE.Texture;
  planetMars: THREE.Texture;
  planetJupiter: THREE.Texture;
  milkyWay: THREE.Texture;
}

let cachedTextures: ProceduralTextures | null = null;

function loadPlanetMap(
  loader: THREE.TextureLoader,
  url: string,
  isColor = true
): THREE.Texture {
  const tex = loader.load(url);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 16;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function getProceduralTextures(): ProceduralTextures {
  if (cachedTextures) return cachedTextures;

  // 1. Hull Panel Texture
  const [hullC, hCtx] = makeCanvas(512, 512);
  hCtx.fillStyle = '#d4dce6';
  hCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    for (let x = 0; x < 512; x += 128) {
      const shade = 205 + ((x * 7 + y * 13) % 18);
      hCtx.fillStyle = `rgb(${shade}, ${shade + 5}, ${shade + 12})`;
      hCtx.fillRect(x + 2, y + 2, 124, 60);
    }
  }
  hCtx.strokeStyle = 'rgba(40, 55, 75, 0.45)';
  hCtx.lineWidth = 2;
  for (let y = 0; y <= 512; y += 64) {
    hCtx.beginPath();
    hCtx.moveTo(0, y);
    hCtx.lineTo(512, y);
    hCtx.stroke();
  }
  for (let x = 0; x <= 512; x += 128) {
    hCtx.beginPath();
    hCtx.moveTo(x, 0);
    hCtx.lineTo(x, 512);
    hCtx.stroke();
  }
  const hullPanel = new THREE.CanvasTexture(hullC);
  hullPanel.wrapS = hullPanel.wrapT = THREE.RepeatWrapping;
  hullPanel.colorSpace = THREE.SRGBColorSpace;

  // 2. Gold MLI Crinkle Foil
  const [foilC, fCtx] = makeCanvas(512, 512);
  fCtx.fillStyle = '#c89b2b';
  fCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const size = 12 + (i % 26);
    const bright = (i % 5) * 18;
    fCtx.fillStyle = `rgba(${180 + bright}, ${130 + bright * 0.8}, ${30 + bright * 0.3}, 0.42)`;
    fCtx.beginPath();
    fCtx.moveTo(x, y);
    fCtx.lineTo(x + size, y + (i % 15) - 7);
    fCtx.lineTo(x + size * 0.5, y + size * 0.8);
    fCtx.closePath();
    fCtx.fill();
  }
  fCtx.strokeStyle = 'rgba(95, 62, 10, 0.35)';
  fCtx.lineWidth = 2;
  for (let y = 0; y <= 512; y += 128) {
    fCtx.beginPath();
    fCtx.moveTo(0, y);
    fCtx.lineTo(512, y);
    fCtx.stroke();
  }
  const goldFoil = new THREE.CanvasTexture(foilC);
  goldFoil.wrapS = goldFoil.wrapT = THREE.RepeatWrapping;
  goldFoil.colorSpace = THREE.SRGBColorSpace;

  // 3. Solar Photovoltaic Cell Grid
  const [solC, sCtx] = makeCanvas(512, 512);
  sCtx.fillStyle = '#0c1f4a';
  sCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 64) {
      sCtx.fillStyle = (x + y) % 128 === 0 ? '#112c66' : '#0d2557';
      sCtx.fillRect(x + 2, y + 2, 60, 28);
      sCtx.fillStyle = 'rgba(180, 210, 255, 0.28)';
      sCtx.fillRect(x + 2, y + 15, 60, 1);
    }
  }
  sCtx.strokeStyle = '#9bb8e8';
  sCtx.lineWidth = 2;
  for (let x = 0; x <= 512; x += 64) {
    sCtx.beginPath();
    sCtx.moveTo(x, 0);
    sCtx.lineTo(x, 512);
    sCtx.stroke();
  }
  const solarCell = new THREE.CanvasTexture(solC);
  solarCell.wrapS = solarCell.wrapT = THREE.RepeatWrapping;
  solarCell.colorSpace = THREE.SRGBColorSpace;

  // 4. Radiator Heat-Pipe Ribs
  const [radC, rCtx] = makeCanvas(256, 256);
  rCtx.fillStyle = '#333944';
  rCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    rCtx.fillStyle = y % 16 === 0 ? '#454e5d' : '#262b34';
    rCtx.fillRect(0, y, 256, 5);
  }
  rCtx.fillStyle = '#5c6678';
  rCtx.fillRect(0, 122, 256, 12);
  const radiatorRibs = new THREE.CanvasTexture(radC);
  radiatorRibs.wrapS = radiatorRibs.wrapT = THREE.RepeatWrapping;
  radiatorRibs.colorSpace = THREE.SRGBColorSpace;

  // 5. Radiation Hazard Stripe
  const [hazC, hzCtx] = makeCanvas(256, 64);
  hzCtx.fillStyle = '#e5a823';
  hzCtx.fillRect(0, 0, 256, 64);
  hzCtx.fillStyle = '#1b1d21';
  for (let x = -64; x < 320; x += 32) {
    hzCtx.beginPath();
    hzCtx.moveTo(x, 0);
    hzCtx.lineTo(x + 16, 0);
    hzCtx.lineTo(x - 8, 64);
    hzCtx.lineTo(x - 24, 64);
    hzCtx.closePath();
    hzCtx.fill();
  }
  const hazardStripe = new THREE.CanvasTexture(hazC);
  hazardStripe.wrapS = hazardStripe.wrapT = THREE.RepeatWrapping;
  hazardStripe.colorSpace = THREE.SRGBColorSpace;

  // 6. Ceramic TPS Heat-Shield Tile Pattern (readable dark carbon-slate SiC tiles)
  const [tpsC, tCtx] = makeCanvas(256, 256);
  tCtx.fillStyle = '#252a34';
  tCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      const off = (y / 32) % 2 === 0 ? 0 : 16;
      const v = 64 + ((x * 5 + y * 9) % 22);
      tCtx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 10})`;
      tCtx.fillRect(((x + off) % 256) + 1, y + 1, 29, 29);
      tCtx.strokeStyle = 'rgba(255,255,255,0.06)';
      tCtx.lineWidth = 1;
      tCtx.strokeRect(((x + off) % 256) + 2, y + 2, 27, 27);
    }
  }
  const tpsTiles = new THREE.CanvasTexture(tpsC);
  tpsTiles.wrapS = tpsTiles.wrapT = THREE.RepeatWrapping;
  tpsTiles.colorSpace = THREE.SRGBColorSpace;

  // 7. Ultra-High-Resolution 8K / 4K NASA & Solar System Scope Planetary Maps (served from /textures/)
  const loader = new THREE.TextureLoader();
  const planetEarth = loadPlanetMap(loader, '/textures/earth_day.jpg', true);
  const planetEarthClouds = loadPlanetMap(loader, '/textures/earth_clouds.jpg', false);
  const planetEarthNormal = loadPlanetMap(loader, '/textures/earth_normal.jpg', false);
  const planetEarthSpecular = loadPlanetMap(loader, '/textures/earth_specular.jpg', false);
  const planetMoon = loadPlanetMap(loader, '/textures/moon.jpg', true);
  const planetMars = loadPlanetMap(loader, '/textures/mars.jpg', true);
  const planetJupiter = loadPlanetMap(loader, '/textures/jupiter.jpg', true);
  const milkyWay = loadPlanetMap(loader, '/textures/milkyway.jpg', true);

  cachedTextures = {
    hullPanel,
    goldFoil,
    solarCell,
    radiatorRibs,
    hazardStripe,
    tpsTiles,
    planetEarth,
    planetEarthClouds,
    planetEarthNormal,
    planetEarthSpecular,
    planetMoon,
    planetMars,
    planetJupiter,
    milkyWay,
  };
  return cachedTextures;
}

/**
 * Converts Kelvin temperature into realistic blackbody emissive RGB color
 * for glowing spacecraft thermal radiators and heated TPS / hull surfaces!
 */
export function kelvinToEmissiveColor(tempK: number, target = new THREE.Color()): THREE.Color {
  if (tempK < 520) {
    return target.setRGB(0, 0, 0);
  }
  const t = Math.min(1, (tempK - 520) / 1400);
  const r = Math.min(1, Math.pow(t, 0.52) * 1.45);
  const g = Math.min(1, Math.max(0, (t - 0.2) * 1.18) ** 1.32);
  const b = Math.min(1, Math.max(0, (t - 0.58) * 1.9) ** 1.75);
  return target.setRGB(r, g, b);
}
