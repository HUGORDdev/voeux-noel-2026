"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type FlakeKind = "bokeh" | "soft" | "crystal";

interface Flake {
  x: number;
  y: number;
  size: number;
  deposit: number;
  speedY: number;
  baseWind: number;
  windFactor: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  kind: FlakeKind;
  rotation: number;
  rotationSpeed: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface WindRibbon {
  x: number;
  y: number;
  length: number;
  speed: number;
  amp: number;
  freq: number;
  phase: number;
  alpha: number;
  lineWidth: number;
  lowAltitude: boolean;
}

interface Spindrift {
  x: number;
  aboveGround: number;
  length: number;
  speed: number;
  alpha: number;
}

interface LandingSpark {
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
}

function createBokehSprite(size: number): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 252, 245, 0.95)");
  grad.addColorStop(0.35, "rgba(247, 243, 235, 0.65)");
  grad.addColorStop(0.7, "rgba(247, 243, 235, 0.16)");
  grad.addColorStop(1, "rgba(247, 243, 235, 0)");

  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

function createSoftSprite(size: number): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.5, "rgba(247, 243, 235, 0.8)");
  grad.addColorStop(1, "rgba(247, 243, 235, 0)");

  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

function createCrystalSprite(size: number): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = size / 2;
  const arm = half * 0.78;

  sctx.translate(half, half);
  sctx.strokeStyle = "rgba(252, 249, 242, 0.95)";
  sctx.lineCap = "round";
  sctx.lineWidth = 1.4;

  for (let i = 0; i < 6; i++) {
    sctx.save();
    sctx.rotate((Math.PI / 3) * i);

    sctx.beginPath();
    sctx.moveTo(0, 0);
    sctx.lineTo(0, -arm);
    sctx.stroke();

    sctx.beginPath();
    sctx.moveTo(0, -arm * 0.55);
    sctx.lineTo(-arm * 0.22, -arm * 0.75);
    sctx.moveTo(0, -arm * 0.55);
    sctx.lineTo(arm * 0.22, -arm * 0.75);
    sctx.stroke();

    sctx.restore();
  }

  sctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  sctx.beginPath();
  sctx.arc(0, 0, 1.8, 0, Math.PI * 2);
  sctx.fill();

  return sprite;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const bokehSprite = createBokehSprite(32);
    const softSprite = createSoftSprite(20);
    const crystalSprite = createCrystalSprite(28);

    const STEP = 6; // 1 point tous les 6px : léger et ultra-lisse
    const MAX_SPARKS = 14;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cols = Math.max(12, Math.ceil(width / STEP) + 1);
    let maxPileHeight = width < 640 ? 68 : 84;

    // Hauteurs des tas de neige (avant + arrière-plan)
    let frontPile = new Float32Array(cols);
    let backPile = new Float32Array(cols);

    let flakes: Flake[] = [];
    let stars: Star[] = [];
    let windRibbons: WindRibbon[] = [];
    let spindrifts: Spindrift[] = [];
    const landingSparks: LandingSpark[] = [];

    const initSnowPiles = (w: number, steadyState: boolean) => {
      cols = Math.max(12, Math.ceil(w / STEP) + 1);
      maxPileHeight = w < 640 ? 68 : 84;
      frontPile = new Float32Array(cols);
      backPile = new Float32Array(cols);

      for (let i = 0; i < cols; i++) {
        const x = i * STEP;
        const baseWave =
          Math.sin(x * 0.011) * 4 +
          Math.cos(x * 0.023 + 0.8) * 2.5;
        const backWave =
          Math.sin(x * 0.009 + 1.9) * 8 +
          Math.cos(x * 0.019) * 4;

        if (steadyState) {
          frontPile[i] = Math.min(maxPileHeight, 26 + baseWave * 1.8);
          backPile[i] = Math.min(maxPileHeight + 14, 38 + backWave * 1.4);
        } else {
          // Démarre avec une fine couche pour voir la neige monter en direct
          frontPile[i] = Math.max(6, 11 + baseWave);
          backPile[i] = Math.max(10, 18 + backWave * 0.7);
        }
      }
    };

    const resampleSnowPiles = (nextW: number) => {
      const nextCols = Math.max(12, Math.ceil(nextW / STEP) + 1);
      const nextFront = new Float32Array(nextCols);
      const nextBack = new Float32Array(nextCols);
      const oldCols = frontPile.length;

      for (let i = 0; i < nextCols; i++) {
        const ratio = (i / Math.max(1, nextCols - 1)) * (oldCols - 1);
        const idx0 = Math.floor(ratio);
        const idx1 = Math.min(oldCols - 1, idx0 + 1);
        const t = ratio - idx0;
        nextFront[i] = frontPile[idx0] * (1 - t) + frontPile[idx1] * t;
        nextBack[i] = backPile[idx0] * (1 - t) + backPile[idx1] * t;
      }

      cols = nextCols;
      maxPileHeight = nextW < 640 ? 68 : 84;
      frontPile = nextFront;
      backPile = nextBack;
    };

    const getPileHeightAt = (pile: Float32Array, x: number): number => {
      const clampedX = Math.max(0, Math.min(width, x));
      const fIdx = clampedX / STEP;
      const i0 = Math.min(cols - 1, Math.floor(fIdx));
      const i1 = Math.min(cols - 1, i0 + 1);
      const t = fIdx - i0;
      return pile[i0] * (1 - t) + pile[i1] * t;
    };

    const depositSnowAt = (x: number, amount: number, addToBack: boolean) => {
      const center = Math.max(0, Math.min(cols - 1, Math.round(x / STEP)));
      const weights = [0.14, 0.22, 0.28, 0.22, 0.14]; // Répartition douce sur 5 colonnes

      for (let offset = -2; offset <= 2; offset++) {
        const idx = center + offset;
        if (idx < 0 || idx >= cols) continue;

        const w = weights[offset + 2];
        if (addToBack) {
          const cap = maxPileHeight + 12;
          const room = Math.max(0, 1 - backPile[idx] / cap);
          backPile[idx] = Math.min(cap, backPile[idx] + amount * w * (0.4 + room));
        } else {
          const room = Math.max(0, 1 - frontPile[idx] / maxPileHeight);
          frontPile[idx] = Math.min(
            maxPileHeight,
            frontPile[idx] + amount * w * (0.35 + room)
          );
        }
      }
    };

    const relaxPile = (pile: Float32Array, maxSlope: number, windDrift: number) => {
      // Lissage naturel (angle de repos) pour former des tas arrondis
      for (let i = 0; i < cols - 1; i++) {
        const diff = pile[i] - pile[i + 1];
        if (diff > maxSlope) {
          const transfer = (diff - maxSlope) * 0.28;
          pile[i] -= transfer;
          pile[i + 1] += transfer;
        } else if (diff < -maxSlope) {
          const transfer = (-diff - maxSlope) * 0.28;
          pile[i] += transfer;
          pile[i + 1] -= transfer;
        }

        // Légère sculpture par le vent glacial vers la droite
        if (windDrift > 0.01 && pile[i] > 14) {
          const blown = Math.min(0.035, windDrift * 0.025);
          pile[i] -= blown;
          pile[i + 1] += blown;
        }
      }
    };

    const spawnLandingSpark = (x: number, y: number, radius: number) => {
      if (landingSparks.length >= MAX_SPARKS) {
        landingSparks.shift();
      }
      landingSparks.push({
        x,
        y,
        radius,
        life: 0,
        maxLife: 0.42,
      });
    };

    const createScene = (w: number, h: number) => {
      const isMobile = w < 640;
      const totalFlakes = isMobile ? 48 : 74;

      flakes = Array.from({ length: totalFlakes }, (_, idx) => {
        const layerRoll = idx % 10;
        if (layerRoll <= 4) {
          return {
            x: Math.random() * w,
            y: Math.random() * (h - 24),
            size: 3.5 + Math.random() * 2.5,
            deposit: 0.65,
            speedY: 18 + Math.random() * 14,
            baseWind: 4 + Math.random() * 5,
            windFactor: 14,
            swayAmp: 6 + Math.random() * 8,
            swayFreq: 0.45 + Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.24 + Math.random() * 0.22,
            kind: "soft" as FlakeKind,
            rotation: 0,
            rotationSpeed: 0,
          };
        }

        if (layerRoll <= 7) {
          return {
            x: Math.random() * w,
            y: Math.random() * (h - 24),
            size: 7.5 + Math.random() * 4,
            deposit: 1.15,
            speedY: 30 + Math.random() * 18,
            baseWind: 7 + Math.random() * 6,
            windFactor: 26,
            swayAmp: 12 + Math.random() * 12,
            swayFreq: 0.55 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.44 + Math.random() * 0.28,
            kind: "bokeh" as FlakeKind,
            rotation: 0,
            rotationSpeed: 0,
          };
        }

        const isCrystal = idx % 2 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * (h - 24),
          size: isCrystal ? 12 + Math.random() * 5 : 13 + Math.random() * 6,
          deposit: 1.65,
          speedY: 42 + Math.random() * 22,
          baseWind: 10 + Math.random() * 9,
          windFactor: 42,
          swayAmp: 16 + Math.random() * 14,
          swayFreq: 0.65 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          alpha: isCrystal ? 0.58 + Math.random() * 0.3 : 0.38 + Math.random() * 0.25,
          kind: isCrystal ? ("crystal" as FlakeKind) : ("bokeh" as FlakeKind),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.25 + Math.random() * 0.45),
        };
      });

      const starCount = isMobile ? 18 : 28;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * (h * 0.58),
        radius: 0.7 + Math.random() * 1.0,
        baseAlpha: 0.18 + Math.random() * 0.42,
        twinkleSpeed: 0.8 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
      }));

      const ribbonCount = isMobile ? 3 : 4;
      windRibbons = Array.from({ length: ribbonCount }, (_, idx) => {
        const lowAltitude = idx >= ribbonCount - 2;
        const length = (isMobile ? 130 : 210) + Math.random() * 110;
        return {
          x: Math.random() * (w + length) - length,
          y: lowAltitude
            ? h - 55 - Math.random() * 55
            : h * (0.18 + Math.random() * 0.46),
          length,
          speed: (lowAltitude ? 145 : 105) + Math.random() * 75,
          amp: lowAltitude ? 5 + Math.random() * 5 : 10 + Math.random() * 10,
          freq: 0.02 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          alpha: lowAltitude ? 0.16 + Math.random() * 0.08 : 0.09 + Math.random() * 0.07,
          lineWidth: lowAltitude ? 1.5 : 1.2,
          lowAltitude,
        };
      });

      const spindriftCount = isMobile ? 10 : 16;
      spindrifts = Array.from({ length: spindriftCount }, () => ({
        x: Math.random() * w,
        aboveGround: 6 + Math.random() * 34,
        length: 8 + Math.random() * 14,
        speed: 115 + Math.random() * 90,
        alpha: 0.2 + Math.random() * 0.28,
      }));
    };

    const drawSmoothSnowLayer = (
      pile: Float32Array,
      fillStyle: CanvasGradient | string,
      crestStroke: string | null
    ) => {
      const getY = (idx: number) => height - pile[idx];

      // Remplissage du tas de neige
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, getY(0));

      for (let i = 0; i < cols - 1; i++) {
        const x0 = i * STEP;
        const y0 = getY(i);
        const x1 = Math.min(width, (i + 1) * STEP);
        const y1 = getY(i + 1);
        const mx = (x0 + x1) * 0.5;
        const my = (y0 + y1) * 0.5;
        ctx.quadraticCurveTo(x0, y0, mx, my);
      }

      ctx.lineTo(width, getY(cols - 1));
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      // Crête lumineuse lunaire sur le dessus
      if (crestStroke) {
        ctx.beginPath();
        ctx.moveTo(0, getY(0));
        for (let i = 0; i < cols - 1; i++) {
          const x0 = i * STEP;
          const y0 = getY(i);
          const x1 = Math.min(width, (i + 1) * STEP);
          const y1 = getY(i + 1);
          const mx = (x0 + x1) * 0.5;
          const my = (y0 + y1) * 0.5;
          ctx.quadraticCurveTo(x0, y0, mx, my);
        }
        ctx.lineTo(width, getY(cols - 1));
        ctx.strokeStyle = crestStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const applyCanvasDimensions = (w: number, h: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (elapsed: number, dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Étoiles scintillantes
      for (const star of stars) {
        const twinkle = animate
          ? 0.55 + 0.45 * Math.sin(elapsed * star.twinkleSpeed + star.phase)
          : 1;
        ctx.globalAlpha = star.baseAlpha * twinkle;
        ctx.fillStyle = "#f7f3eb";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Intensité cyclique des rafales de vent glacial
      const gustWave = animate
        ? Math.max(0, Math.sin(elapsed * 0.42) * 0.65 + Math.sin(elapsed * 0.19 + 1.1) * 0.35)
        : 0;

      // 2. Voiles de vent glacial
      if (animate) {
        ctx.lineCap = "round";
        for (const ribbon of windRibbons) {
          ribbon.x += (ribbon.speed + gustWave * 115) * dt;
          if (ribbon.x > width + 40) {
            ribbon.x = -ribbon.length - Math.random() * 160;
            ribbon.y = ribbon.lowAltitude
              ? height - (getPileHeightAt(frontPile, width * 0.5) + 18 + Math.random() * 42)
              : height * (0.16 + Math.random() * 0.48);
          }

          const dynamicAlpha = ribbon.alpha * (0.35 + gustWave * 0.85);
          const grad = ctx.createLinearGradient(
            ribbon.x,
            0,
            ribbon.x + ribbon.length,
            0
          );
          grad.addColorStop(0, "rgba(210, 236, 255, 0)");
          grad.addColorStop(0.45, `rgba(220, 242, 255, ${dynamicAlpha})`);
          grad.addColorStop(1, "rgba(210, 236, 255, 0)");

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = ribbon.lineWidth;
          ctx.beginPath();

          const segments = 6;
          const step = ribbon.length / segments;
          for (let i = 0; i <= segments; i++) {
            const px = ribbon.x + i * step;
            const py =
              ribbon.y +
              Math.sin(px * ribbon.freq + elapsed * 2.2 + ribbon.phase) * ribbon.amp;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }

      // 3. Flocons + détection d'impact réel sur les tas de neige
      for (const flake of flakes) {
        const sway = animate
          ? Math.sin(elapsed * flake.swayFreq + flake.phase) * flake.swayAmp +
            Math.cos(elapsed * flake.swayFreq * 0.55 + flake.phase) * (flake.swayAmp * 0.35)
          : 0;

        if (animate) {
          flake.y += flake.speedY * dt;
          flake.x += (flake.baseWind + gustWave * flake.windFactor) * dt;
          flake.rotation += (flake.rotationSpeed + gustWave * 0.4) * dt;

          if (flake.x > width + flake.size) {
            flake.x = -flake.size;
          } else if (flake.x < -flake.size) {
            flake.x = width + flake.size;
          }
        }

        const drawX = flake.x + sway;

        // Si le flocon atteint le tas de neige au sol -> il s'y ajoute !
        if (animate) {
          const isBackgroundFlake = flake.kind === "soft";
          const targetPile = isBackgroundFlake ? backPile : frontPile;
          const groundY = height - getPileHeightAt(targetPile, drawX);

          if (flake.y + flake.size * 0.25 >= groundY) {
            depositSnowAt(drawX, flake.deposit, isBackgroundFlake);
            if (!isBackgroundFlake) {
              spawnLandingSpark(
                Math.max(4, Math.min(width - 4, drawX)),
                groundY,
                Math.min(3.4, flake.size * 0.24)
              );
            }
            flake.y = -flake.size - Math.random() * 24;
            flake.x = Math.random() * width;
            continue;
          }
        }

        const half = flake.size / 2;
        ctx.globalAlpha = flake.alpha;

        if (flake.kind === "crystal") {
          ctx.save();
          ctx.translate(drawX, flake.y);
          ctx.rotate(flake.rotation);
          ctx.drawImage(crystalSprite, -half, -half, flake.size, flake.size);
          ctx.restore();
        } else if (flake.kind === "bokeh") {
          ctx.drawImage(bokehSprite, drawX - half, flake.y - half, flake.size, flake.size);
        } else {
          ctx.drawImage(softSprite, drawX - half, flake.y - half, flake.size, flake.size);
        }
      }

      // Lissage / tassement naturel des tas de neige
      if (animate) {
        relaxPile(backPile, 1.35, gustWave * 0.4);
        relaxPile(frontPile, 1.15, gustWave);
      }

      // 4. Brume glaciale juste au-dessus du sol enneigé
      ctx.globalAlpha = 1;
      const mistTop = height - maxPileHeight - 36;
      const mistGrad = ctx.createLinearGradient(0, mistTop, 0, height);
      mistGrad.addColorStop(0, "rgba(186, 222, 255, 0)");
      mistGrad.addColorStop(0.6, "rgba(186, 222, 255, 0.07)");
      mistGrad.addColorStop(1, "rgba(186, 222, 255, 0.14)");
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, mistTop, width, maxPileHeight + 36);

      // 5. Tas de neige arrière (ombre lunaire)
      const backGrad = ctx.createLinearGradient(
        0,
        height - maxPileHeight - 12,
        0,
        height
      );
      backGrad.addColorStop(0, "rgba(186, 214, 242, 0.42)");
      backGrad.addColorStop(1, "rgba(136, 172, 210, 0.52)");
      drawSmoothSnowLayer(backPile, backGrad, null);

      // 6. Tas de neige avant (où s'accumulent les flocons)
      const frontGrad = ctx.createLinearGradient(0, height - maxPileHeight, 0, height);
      frontGrad.addColorStop(0, "rgba(247, 243, 235, 0.96)");
      frontGrad.addColorStop(0.55, "rgba(227, 237, 247, 0.96)");
      frontGrad.addColorStop(1, "rgba(192, 214, 236, 0.98)");
      drawSmoothSnowLayer(frontPile, frontGrad, "rgba(255, 255, 255, 0.65)");

      // 7. Micro-éclats là où les flocons viennent de se poser
      if (animate) {
        for (let i = landingSparks.length - 1; i >= 0; i--) {
          const sp = landingSparks[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            landingSparks.splice(i, 1);
            continue;
          }
          const progress = sp.life / sp.maxLife;
          const fade = Math.sin(progress * Math.PI);
          ctx.globalAlpha = fade * 0.75;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(sp.x, sp.y - progress * 2, sp.radius * (1 - progress * 0.3), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 8. Poudrerie soufflée au ras des tas pendant les rafales
      if (animate && gustWave > 0.12) {
        ctx.strokeStyle = "#eef6ff";
        ctx.lineCap = "round";
        ctx.lineWidth = 1.1;

        for (const s of spindrifts) {
          s.x += (s.speed + gustWave * 150) * dt;
          if (s.x > width + s.length) {
            s.x = -s.length - Math.random() * 80;
            s.aboveGround = 6 + Math.random() * 34;
          }

          const groundY = height - getPileHeightAt(frontPile, s.x);
          const sy = groundY - s.aboveGround;
          ctx.globalAlpha = s.alpha * gustWave;
          ctx.beginPath();
          ctx.moveTo(s.x, sy);
          ctx.lineTo(s.x + s.length * (0.6 + gustWave * 0.6), sy - 1.5);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    applyCanvasDimensions(width, height);
    initSnowPiles(width, Boolean(prefersReducedMotion));
    createScene(width, height);

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      const widthChanged = Math.abs(nextW - width) > 2;
      const heightJumped = Math.abs(nextH - height) > 140;

      width = nextW;
      height = nextH;
      applyCanvasDimensions(width, height);

      if (widthChanged) {
        resampleSnowPiles(width);
      }
      if (widthChanged || heightJumped) {
        createScene(width, height);
      }

      if (prefersReducedMotion) {
        drawFrame(0, 0, false);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0, 0, false);
      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }

    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      drawFrame(elapsed, dt, true);
      animationId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
      } else {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(tick);
      }
    };

    animationId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}