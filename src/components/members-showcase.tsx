'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface CardItemData {
  id: string;
  title: string;
  category: string;
  year: string;
  bg: string;
  accent: string;
  highlight: string;
  layout: 'waveform' | 'swiss' | 'telemetry' | 'optics' | 'tokens' | 'motion';
  summary: string;
  photoUrl?: string;
}

/**
 * Portfolio / Team Case Study Data
 * Tall vertical portrait orientation (3:4 aspect ratio).
 */
const cardsData: CardItemData[] = [
  {
    id: '01',
    title: 'Siddhartha Singh | Maintainer @Trajectory-IR',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'swiss',
    photoUrl: '/members/siddhartha-singh.jpg',
    summary:
      'Maintainer @Trajectory-IR driving core protocol stability, testing, and ecosystem integrations.',
  },
  {
    id: '02',
    title: 'Ayush Patel | Maintainer @Trajectory-IR',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'telemetry',
    photoUrl: '/members/ayush-patel.jpg',
    summary:
      "Maintainer @Trajectory-IR contributing to Trajectory IR's open-source ecosystem and runtime tooling.",
  },
  {
    id: '03',
    title: 'Monika Jhakhar | Maintainer @Trajectory-IR',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'tokens',
    photoUrl: '/members/monika-jhakhar.jpg',
    summary:
      'Maintainer @Trajectory-IR overseeing repository stewardship, specifications, and release quality.',
  },
  {
    id: '04',
    title: "Anya Verma | UI/UX Designer · Core Member @Coder's OG's",
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'waveform',
    photoUrl: '/members/anya-verma.jpg',
    summary:
      "UI/UX Designer and Core Member @Coder's OG's helping shape Trajectory IR's interface craft and developer experience.",
  },
  {
    id: '05',
    title: 'Soumya Sagar | Founding Member @Trajectory-IR · UI/UX Designer',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'swiss',
    photoUrl: '/members/soumya-sagar.jpg',
    summary:
      'Founding Member of @Trajectory-IR and UI/UX Designer architecting durable semantic execution and product experience.',
  },
  {
    id: '06',
    title: 'Krishiv Agarwal | System Designer & Architecture',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'telemetry',
    photoUrl: '/members/krishiv-agarwal.jpg',
    summary:
      'System Designer & Architecture contributor shaping Trajectory IR’s layered execution model and component interfaces.',
  },
  {
    id: '07',
    title: 'Ayush Bhandari | Reviewer @Trajectory-IR',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'motion',
    photoUrl: '/members/ayush-bhandari.jpg',
    summary:
      'Reviewer @Trajectory-IR focused on code quality, conformance verification, and specification rigor.',
  },
  {
    id: '08',
    title: "Ayush Raj | UI/UX Designer · Core Member @Coder's OG's",
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'optics',
    photoUrl: '/members/ayush-raj.jpg',
    summary:
      "UI/UX Designer and Core Member @Coder's OG's contributing to Trajectory IR's design language and runtime architecture.",
  },
  {
    id: '09',
    title: 'Kunal Dadlani | Beta Tester & Feedbacks',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'tokens',
    photoUrl: '/members/kunal-dadlani.jpg',
    summary:
      'Beta Tester & Feedbacks contributor validating real-world agent workflows, edge cases, and usability.',
  },
  {
    id: '10',
    title: 'Kunal Singhi Jain | Beta Tester & Feedbacks',
    category: 'Trajectory IR Team',
    year: '2026',
    bg: '#081326',
    accent: '#F8FAFC',
    highlight: '#38BDF8',
    layout: 'motion',
    photoUrl: '/members/kunal-singhi-jain.jpg',
    summary:
      'Beta Tester & Feedbacks contributor stress-testing agent execution flows and developer ergonomics.',
  },
];

/**
 * Helper: Draw rounded rectangle path on 2D canvas
 */
function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Renders high-DPI vertical portrait (3:4) UI artwork onto an HTML5 canvas
 */
function renderCardArtwork(
  ctx: CanvasRenderingContext2D,
  item: CardItemData,
  width: number,
  height: number,
  photoImg?: HTMLImageElement
) {
  if (photoImg && photoImg.complete && photoImg.naturalWidth > 0) {
    // Full-bleed cover crop of member portrait photo
    const imgRatio = photoImg.naturalWidth / photoImg.naturalHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let drawX = 0;
    let drawY = 0;
    if (imgRatio > canvasRatio) {
      drawH = height;
      drawW = height * imgRatio;
      drawX = (width - drawW) / 2;
    } else {
      drawW = width;
      drawH = width / imgRatio;
      drawY = (height - drawH) / 2;
    }
    ctx.drawImage(photoImg, drawX, drawY, drawW, drawH);

    // Subtle top & strong bottom gradient scrim for legible typography
    const topScrim = ctx.createLinearGradient(0, 0, 0, height * 0.22);
    topScrim.addColorStop(0, 'rgba(2, 11, 24, 0.55)');
    topScrim.addColorStop(1, 'transparent');
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, width, height * 0.22);

    const botScrim = ctx.createLinearGradient(0, height * 0.48, 0, height);
    botScrim.addColorStop(0, 'transparent');
    botScrim.addColorStop(0.55, 'rgba(2, 11, 24, 0.68)');
    botScrim.addColorStop(1, 'rgba(2, 11, 24, 0.94)');
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, height * 0.48, width, height * 0.52);

    const pad = Math.round(width * 0.08);
    const innerW = width - pad * 2;
    ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
    ctx.font = `600 ${Math.round(width * 0.028)}px Inter, system-ui, sans-serif`;
    ctx.fillText(`MEMBER / ${item.id}`, pad, pad + Math.round(height * 0.022));
    ctx.textAlign = 'right';
    ctx.fillText(item.year, width - pad, pad + Math.round(height * 0.022));
    ctx.textAlign = 'left';

    const footerTop = height - pad - Math.round(height * 0.13);
    ctx.fillStyle = item.highlight;
    ctx.font = `600 ${Math.round(width * 0.028)}px Inter, system-ui, sans-serif`;
    ctx.fillText(item.category.toUpperCase(), pad, footerTop, innerW);

    const titleParts = item.title.split('|');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `600 ${Math.round(width * 0.062)}px "Plus Jakarta Sans", Inter, system-ui, sans-serif`;
    ctx.fillText(titleParts[0].trim(), pad, footerTop + Math.round(height * 0.062), innerW);
    if (titleParts[1]) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.88)';
      ctx.font = `400 ${Math.round(width * 0.036)}px Inter, system-ui, sans-serif`;
      ctx.fillText(titleParts[1].trim(), pad, footerTop + Math.round(height * 0.108), innerW);
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, width - 3, height - 3);
    return;
  }

  const isLight =
    item.bg.toLowerCase().startsWith('#f') || item.bg.toLowerCase().startsWith('#e');

  // Card background
  ctx.fillStyle = item.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient radial glow
  const grad = ctx.createRadialGradient(
    width * 0.78,
    height * 0.22,
    10,
    width * 0.78,
    height * 0.22,
    width * 0.85
  );
  grad.addColorStop(0, `${item.highlight}26`);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const pad = Math.round(width * 0.08);
  const innerW = width - pad * 2;

  // Top Header Bar
  ctx.fillStyle = item.accent;
  ctx.globalAlpha = 0.55;
  ctx.font = `600 ${Math.round(width * 0.028)}px Inter, system-ui, sans-serif`;
  ctx.fillText(`INDEX / ${item.id}`, pad, pad + Math.round(height * 0.022));

  ctx.textAlign = 'right';
  ctx.fillText(item.year, width - pad, pad + Math.round(height * 0.022));
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  // Hairline top divider
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, pad + Math.round(height * 0.042));
  ctx.lineTo(width - pad, pad + Math.round(height * 0.042));
  ctx.stroke();

  // Main UI Visual Stage (Middle Portrait Area)
  const stageTop = pad + Math.round(height * 0.075);
  const stageH = Math.round(height * 0.56);

  roundRectPath(ctx, pad, stageTop, innerW, stageH, 22);
  ctx.fillStyle = isLight ? 'rgba(0,0,0,0.045)' : 'rgba(255,255,255,0.045)';
  ctx.fill();
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (item.layout === 'waveform') {
    // Acoustic vertical equalizer bars
    const bars = 26;
    const gap = (innerW * 0.8) / bars;
    const startX = pad + innerW * 0.1;
    const centerY = stageTop + stageH * 0.52;
    for (let i = 0; i < bars; i++) {
      const norm = i / bars;
      const amp =
        (Math.sin(norm * Math.PI * 3.2) * 0.5 + 0.5) *
        Math.sin(norm * Math.PI) *
        (stageH * 0.34);
      ctx.fillStyle = i % 4 === 0 ? item.highlight : item.accent;
      ctx.globalAlpha = i % 4 === 0 ? 0.95 : 0.45;
      roundRectPath(
        ctx,
        startX + i * gap,
        centerY - Math.max(8, amp),
        Math.max(4, gap * 0.55),
        Math.max(16, amp * 2),
        4
      );
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (item.layout === 'swiss') {
    // Swiss typographic poster grid
    ctx.fillStyle = item.highlight;
    ctx.beginPath();
    ctx.arc(
      pad + innerW * 0.34,
      stageTop + stageH * 0.38,
      innerW * 0.22,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.strokeStyle = item.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(
      pad + innerW * 0.26,
      stageTop + stageH * 0.3,
      innerW * 0.56,
      stageH * 0.46
    );

    ctx.fillStyle = item.accent;
    ctx.font = `700 ${Math.round(width * 0.11)}px Inter, system-ui, sans-serif`;
    ctx.fillText(item.id, pad + innerW * 0.12, stageTop + stageH * 0.84);
  } else if (item.layout === 'telemetry') {
    // Concentric radar / spatial rings
    const cx = pad + innerW * 0.5;
    const cy = stageTop + stageH * 0.5;
    [0.14, 0.26, 0.38].forEach((r, idx) => {
      ctx.strokeStyle = idx === 1 ? item.highlight : item.accent;
      ctx.globalAlpha = idx === 1 ? 0.9 : 0.28;
      ctx.lineWidth = idx === 1 ? 4 : 2;
      ctx.beginPath();
      ctx.arc(cx, cy, innerW * r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = item.highlight;
    ctx.beginPath();
    ctx.arc(cx + innerW * 0.18, cy - innerW * 0.18, 9, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.layout === 'optics') {
    // Camera aperture blades & focus reticle
    const cx = pad + innerW * 0.5;
    const cy = stageTop + stageH * 0.5;
    ctx.strokeStyle = item.accent;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, innerW * 0.28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = item.highlight;
    ctx.globalAlpha = 1;
    ctx.strokeRect(
      cx - innerW * 0.14,
      cy - innerW * 0.14,
      innerW * 0.28,
      innerW * 0.28
    );
  } else if (item.layout === 'tokens') {
    // Modular design token swatches
    const cols = 3;
    const rows = 3;
    const cellW = (innerW * 0.76) / cols;
    const cellH = (stageH * 0.72) / rows;
    const sx = pad + innerW * 0.12;
    const sy = stageTop + stageH * 0.14;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isPrimary = r === 1 && c === 1;
        ctx.fillStyle = isPrimary ? item.highlight : item.accent;
        ctx.globalAlpha = isPrimary ? 0.95 : 0.14 + (r + c) * 0.08;
        roundRectPath(
          ctx,
          sx + c * cellW + 6,
          sy + r * cellH + 6,
          cellW - 12,
          cellH - 12,
          12
        );
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else {
    // Bezier motion curve
    ctx.strokeStyle = item.highlight;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pad + innerW * 0.14, stageTop + stageH * 0.78);
    ctx.bezierCurveTo(
      pad + innerW * 0.35,
      stageTop + stageH * 0.78,
      pad + innerW * 0.45,
      stageTop + stageH * 0.22,
      pad + innerW * 0.86,
      stageTop + stageH * 0.22
    );
    ctx.stroke();

    ctx.fillStyle = item.accent;
    ctx.beginPath();
    ctx.arc(
      pad + innerW * 0.56,
      stageTop + stageH * 0.46,
      11,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Bottom Typography Metadata Block
  const footerTop = stageTop + stageH + Math.round(height * 0.065);
  ctx.fillStyle = item.highlight;
  ctx.font = `600 ${Math.round(width * 0.026)}px Inter, system-ui, sans-serif`;
  ctx.fillText(item.category.toUpperCase(), pad, footerTop);

  ctx.fillStyle = item.accent;
  ctx.font = `500 ${Math.round(width * 0.052)}px Inter, system-ui, sans-serif`;
  const titleParts = item.title.split('|');
  ctx.fillText(
    titleParts[0].trim(),
    pad,
    footerTop + Math.round(height * 0.055)
  );
  if (titleParts[1]) {
    ctx.globalAlpha = 0.72;
    ctx.font = `400 ${Math.round(width * 0.04)}px Inter, system-ui, sans-serif`;
    ctx.fillText(
      titleParts[1].trim(),
      pad,
      footerTop + Math.round(height * 0.1)
    );
    ctx.globalAlpha = 1;
  }

  // Crisp subtle outer border
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, width - 3, height - 3);
}

/**
 * Builds a crisp Three.js CanvasTexture (3:4 portrait aspect ratio)
 */
function createCardTexture(item: CardItemData, maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    renderCardArtwork(ctx, item, canvas.width, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;

  if (item.photoUrl && typeof Image !== 'undefined') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (ctx) {
        renderCardArtwork(ctx, item, canvas.width, canvas.height, img);
        texture.needsUpdate = true;
      }
    };
    img.src = item.photoUrl;
  }

  return texture;
}

/**
 * Generates a data URL preview for the modal view when a card is clicked
 */
function createCardPreviewDataUrl(item: CardItemData) {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    renderCardArtwork(ctx, item, canvas.width, canvas.height);
  }
  return canvas.toDataURL('image/png');
}

/**
 * Creates a transparent high-DPI texture for a single monumental headline word/phrase
 * ("MEET THE" or "TEAM") so each line can glide horizontally in opposite directions on scroll.
 */
function createSingleLineTypographyTexture(
  text: string,
  maxAnisotropy = 4,
  variant: 'primary' | 'accent' = 'primary'
) {
  const canvas = document.createElement('canvas');
  canvas.width = 3072;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Resolve Plus Jakarta Sans loaded via next/font (--font-heading)
    const headingVar =
      typeof document !== 'undefined'
        ? getComputedStyle(document.documentElement)
            .getPropertyValue('--font-heading')
            .trim()
        : '';
    const fontStack = headingVar
      ? `${headingVar}, "Plus Jakarta Sans", "Inter", system-ui, sans-serif`
      : '"Plus Jakarta Sans", "Inter", system-ui, sans-serif';

    const weight = variant === 'primary' ? '600' : '500';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = `${weight} 380px ${fontStack}`;

    if (variant === 'primary') {
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(186, 230, 253, 0.22)';
      ctx.shadowBlur = 24;
    } else {
      const grad = ctx.createLinearGradient(0, canvas.height * 0.2, 0, canvas.height * 0.8);
      grad.addColorStop(0, '#E0F2FE');
      grad.addColorStop(0.55, '#BAE6FD');
      grad.addColorStop(1, '#7DD3FC');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.30)';
      ctx.shadowBlur = 28;
    }

    // Tight geometric tracking (-0.035em, matching site hero headings)
    const chars = text.split('');
    const tracking = -13;
    let totalW = 0;
    const widths = chars.map((ch) => {
      const w = ctx.measureText(ch).width;
      totalW += w + tracking;
      return w;
    });
    totalW -= tracking;

    let cursorX = (canvas.width - totalW) / 2;
    const centerY = canvas.height / 2;
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, cursorX + widths[idx] / 2, centerY);
      cursorX += widths[idx] + tracking;
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a crisp rounded-rectangle alpha mask texture so cards smoothly morph
 * from sharp corners in the 3D spiral to clean rounded corners in the 3x2 grid.
 */
function createRoundedAlphaMaskTexture(radiusFraction = 0.065) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, 2, 2, 508, 508, 512 * radiusFraction);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}



interface HelicalStageProps {
  progressRef: React.MutableRefObject<number>;
  onHoverCard: (card: CardItemData | null) => void;
  onSelectCard: (card: CardItemData) => void;
}

/**
 * 3D Helical Spiral + Directional 3x2 Grid Assembly WebGL Stage
 * Features:
 * - Crossing "MEET THE" (Left -> Center -> Right) & "TEAM" (Right -> Center -> Left) 3D typography
 * - Full upward helical spiral ascent of tall vertical portrait cards (3:4)
 * - Directional one-by-one assembly (Left, Mid, Right) into a centered 3x2 grid
 * - Full raycast hover & click support on all cards in both spiral and assembled grid states
 */
function HelicalStage({ progressRef, onHoverCard, onSelectCard }: HelicalStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbacksRef = useRef({ onHoverCard, onSelectCard });

  useEffect(() => {
    callbacksRef.current = { onHoverCard, onSelectCard };
  }, [onHoverCard, onSelectCard]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Renderer & Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 10.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Responsive camera framing so both the 3D helix and 5x2 (desktop) / 2x5 (mobile) grid fit cleanly
    const updateCameraFraming = () => {
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      if (w < 768) {
        camera.position.z = aspect < 0.55 ? 15.8 : 13.6;
      } else if (aspect < 1.1) {
        camera.position.z = 12.6;
      } else if (aspect < 1.4) {
        camera.position.z = 11.0;
      } else {
        camera.position.z = 9.2;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateCameraFraming();

    // 2. Tilted 3D Cylindrical Helix Parameters (Vertical Portrait 3:4 Cards)
    const HELIX_RADIUS = 4.35;
    const HELIX_TILT_Z = THREE.MathUtils.degToRad(12.5);
    const PITCH_PER_RADIAN = 0.64;
    const CARD_ARC_WIDTH = 1.68;
    const CARD_HEIGHT = 2.24; // 3:4 vertical portrait aspect ratio (1.68 / 2.24 = 0.75)
    const ANGULAR_SPAN = CARD_ARC_WIDTH / HELIX_RADIUS;

    const helixGroup = new THREE.Group();
    helixGroup.rotation.z = HELIX_TILT_Z;
    scene.add(helixGroup);

    const evalHelixPoint = (theta: number, yOffset: number, target: THREE.Vector3) => {
      const x = HELIX_RADIUS * Math.sin(theta);
      const z = HELIX_RADIUS * Math.cos(theta);
      const y = theta * PITCH_PER_RADIAN + yOffset;
      target.set(x, y, z);
      return target;
    };

    // 3. Crossing Monumental Typography ("MEET THE" & "TEAM")
    const meetTex = createSingleLineTypographyTexture('MEET THE', maxAnisotropy, 'primary');
    const teamTex = createSingleLineTypographyTexture('TEAM', maxAnisotropy, 'accent');

    const typoPlaneW = 8.4;
    const typoPlaneH = 2.1;

    const meetGeo = new THREE.PlaneGeometry(typoPlaneW, typoPlaneH);
    const meetMat = new THREE.MeshBasicMaterial({
      map: meetTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const meetMesh = new THREE.Mesh(meetGeo, meetMat);
    meetMesh.position.set(0, 0.92, -0.02);
    scene.add(meetMesh);

    const teamGeo = new THREE.PlaneGeometry(typoPlaneW, typoPlaneH);
    const teamMat = new THREE.MeshBasicMaterial({
      map: teamTex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const teamMesh = new THREE.Mesh(teamGeo, teamMat);
    teamMesh.position.set(0, -0.92, -0.02);
    scene.add(teamMesh);

    // 4. Ultra-Thin 3D Helical Guide Rails
    const railPointsTop: THREE.Vector3[] = [];
    const railPointsBottom: THREE.Vector3[] = [];
    const railSamples = 260;
    const railStartTheta = -Math.PI * 3.8;
    const railEndTheta = Math.PI * 4.4;

    for (let i = 0; i <= railSamples; i++) {
      const t = i / railSamples;
      const theta = THREE.MathUtils.lerp(railStartTheta, railEndTheta, t);
      railPointsTop.push(
        evalHelixPoint(theta, CARD_HEIGHT * 0.54, new THREE.Vector3())
      );
      railPointsBottom.push(
        evalHelixPoint(theta, -CARD_HEIGHT * 0.54, new THREE.Vector3())
      );
    }

    const topRailGeo = new THREE.BufferGeometry().setFromPoints(railPointsTop);
    const bottomRailGeo = new THREE.BufferGeometry().setFromPoints(
      railPointsBottom
    );
    const railMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.18,
    });
    const topRail = new THREE.Line(topRailGeo, railMat);
    const bottomRail = new THREE.Line(bottomRailGeo, railMat);
    helixGroup.add(topRail, bottomRail);

    // 5. Curved Vertical Portrait Card Meshes & Rounded Grid Alpha Mask
    const roundedMaskTex = createRoundedAlphaMaskTexture(0.065);
    const segX = 24;
    const segY = 12;

    const cardItems = cardsData.map((project, index) => {
      const geometry = new THREE.PlaneGeometry(
        CARD_ARC_WIDTH,
        CARD_HEIGHT,
        segX,
        segY
      );
      const basePositions = new Float32Array(
        geometry.attributes.position.array
      );
      const texture = createCardTexture(project, maxAnisotropy);

      const material = new THREE.MeshBasicMaterial({
        map: texture,
        alphaMap: null,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData = { index, project };
      helixGroup.add(mesh);

      return {
        index,
        project,
        mesh,
        geometry,
        material,
        texture,
        basePositions,
        hoverLift: 0,
      };
    });

    // Subtle horizontal divider line between Row 1 and Row 2 in the final 5x2 grid
    const gridDividerGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5.4, -0.16, 0.25),
      new THREE.Vector3(5.4, -0.16, 0.25),
    ]);
    const gridDividerMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0,
    });
    const gridDividerLine = new THREE.Line(gridDividerGeo, gridDividerMat);
    scene.add(gridDividerLine);

    // 6. Raycasting for Hover & Click Inspection across ALL cards
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    let pointerActive = false;
    let hoveredIndex = -1;

    const getHitCardIndex = (clientX: number, clientY: number): number => {
      const rect = container.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const visibleMeshes = cardItems
        .filter((c) => c.mesh.visible && c.material.opacity > 0.08)
        .map((c) => c.mesh);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      return hits.length > 0 ? (hits[0].object.userData.index as number) : -1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = true;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      pointerNDC.set(-99, -99);
      hoveredIndex = -1;
      container.style.cursor = 'default';
      if (callbacksRef.current.onHoverCard) {
        callbacksRef.current.onHoverCard(null);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const clickedIdx =
        hoveredIndex !== -1 ? hoveredIndex : getHitCardIndex(e.clientX, e.clientY);
      if (clickedIdx !== -1 && callbacksRef.current.onSelectCard) {
        callbacksRef.current.onSelectCard(cardItems[clickedIdx].project);
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('click', handleClick);

    // 7. Animation & Scroll Choreography Parameters
    // Phase 1 (0.00 -> 0.54): Full spiral ascends all the way up past the top of viewport
    // Phase 2 (0.54 -> 0.86): 6 cards assemble 1-by-1 from Left, Mid & Right into a flat 3x2 grid
    // Phase 3 (0.86 -> 1.00): Pinned hold frame (~14%)
    const SPIRAL_END = 0.54;
    const GRID_END = 0.86;

    const THETA_SPACING = 0.72;
    const START_THETA_CARD_0 = 0.22;
    const TOTAL_TRAVEL_THETA =
      Math.PI * 2.55 + (cardItems.length - 1) * THETA_SPACING;

    // Desktop: 5x2 Grid | Mobile (< 768px): 2x5 Grid
    // On mobile 2x5, pair [04 Anya Verma, 05 Soumya Sagar] together on Row 1 so they are always side-by-side
    const MOBILE_SLOT_ORDER = [0, 1, 4, 2, 3, 5, 6, 7, 8, 9];

    const getGridLayoutConfig = () => {
      const isMobile = container.clientWidth < 768;
      if (isMobile) {
        return {
          isMobile: true,
          cols: 2,
          rows: 5,
          cardScale: 0.92,
          gapX: 0.22,
          gapY: 0.18,
          offsetY: -0.22,
        };
      }
      return {
        isMobile: false,
        cols: 5,
        rows: 2,
        cardScale: 1.18,
        gapX: 0.24,
        gapY: 0.28,
        offsetY: -0.16,
      };
    };

    const getGridSlotPosition = (idx: number) => {
      const cfg = getGridLayoutConfig();
      const visualIdx = cfg.isMobile ? MOBILE_SLOT_ORDER[idx] ?? idx : idx;
      const col = visualIdx % cfg.cols;
      const row = Math.floor(visualIdx / cfg.cols);
      const slotW = CARD_ARC_WIDTH * cfg.cardScale;
      const slotH = CARD_HEIGHT * cfg.cardScale;
      const x = (col - (cfg.cols - 1) / 2) * (slotW + cfg.gapX);
      const y = ((cfg.rows - 1) / 2 - row) * (slotH + cfg.gapY) + cfg.offsetY;
      return { x, y, z: 0.45, col, row, cfg };
    };

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tmpVertex = new THREE.Vector3();
    const spiralWorldPos = new THREE.Vector3();
    const flatLocalVertex = new THREE.Vector3();
    const eulerTmp = new THREE.Euler();

    let dampedProgress = progressRef.current || 0;
    let rafId: number | null = null;

    const updateFrame = () => {
      const targetProgress = THREE.MathUtils.clamp(
        progressRef.current || 0,
        0,
        1
      );
      dampedProgress = THREE.MathUtils.lerp(
        dampedProgress,
        targetProgress,
        0.09
      );

      // Normalized timeline progress for Spiral (0 -> 1) and Grid Assembly (0 -> 1)
      const spiralPhase = THREE.MathUtils.clamp(
        dampedProgress / SPIRAL_END,
        0,
        1
      );
      const gridPhaseRaw = THREE.MathUtils.clamp(
        (dampedProgress - SPIRAL_END) / (GRID_END - SPIRAL_END),
        0,
        1
      );

      // Crossing Typography Choreography:
      // "MEET THE" enters from Left -> matches center around 0.27 -> exits to Right & settles softly
      // "TEAM" enters from Right -> matches center around 0.27 -> exits to Left & settles softly
      const crossProgress = THREE.MathUtils.clamp(dampedProgress / 0.62, 0, 1);
      const crossEase =
        crossProgress < 0.5
          ? 2 * crossProgress * crossProgress
          : 1 - Math.pow(-2 * crossProgress + 2, 2) / 2;

      const meetX = THREE.MathUtils.lerp(-2.35, 2.35, crossEase);
      const teamX = THREE.MathUtils.lerp(2.35, -2.35, crossEase);
      meetMesh.position.x = meetX;
      teamMesh.position.x = teamX;

      // Softly fade background typography into an atmospheric watermark as 3x2 grid assembles
      const watermarkFade = THREE.MathUtils.lerp(
        1.0,
        0.16,
        smoothstep(0.0, 0.45, gridPhaseRaw)
      );
      meetMat.opacity = watermarkFade;
      teamMat.opacity = watermarkFade;

      // Fade helical guide rails cleanly as the spiral finishes ascending
      const railFade = 1 - smoothstep(0.84, 1.0, spiralPhase);
      railMat.opacity = 0.18 * railFade;
      topRail.visible = railFade > 0.01;
      bottomRail.visible = railFade > 0.01;

      // Fade in horizontal row divider line between Row 1 and Row 2 (desktop 5x2 only)
      const isMobileNow = container.clientWidth < 768;
      gridDividerMat.opacity = isMobileNow
        ? 0
        : smoothstep(0.45, 0.92, gridPhaseRaw) * 0.24;

      // Raycast hover detection
      let nextHovered = -1;
      if (pointerActive) {
        raycaster.setFromCamera(pointerNDC, camera);
        const visibleMeshes = cardItems
          .filter((c) => c.mesh.visible && c.material.opacity > 0.08)
          .map((c) => c.mesh);
        const hits = raycaster.intersectObjects(visibleMeshes, false);
        if (hits.length > 0) {
          nextHovered = hits[0].object.userData.index as number;
        }
      }

      if (nextHovered !== hoveredIndex) {
        hoveredIndex = nextHovered;
        container.style.cursor = hoveredIndex !== -1 ? 'pointer' : 'default';
        if (callbacksRef.current.onHoverCard) {
          callbacksRef.current.onHoverCard(
            hoveredIndex !== -1 ? cardItems[hoveredIndex].project : null
          );
        }
      }

      // Update each card along either the 3D Helical Spiral or the Directional 3x2 Grid
      const baseTheta =
        START_THETA_CARD_0 + spiralPhase * TOTAL_TRAVEL_THETA;

      cardItems.forEach((card, idx) => {
        const isHovered = hoveredIndex === idx;
        card.hoverLift = THREE.MathUtils.lerp(
          card.hoverLift,
          isHovered ? 1 : 0,
          0.14
        );

        const posAttr = card.geometry.attributes.position;
        const arr = posAttr.array as Float32Array;
        const baseArr = card.basePositions;

        if (dampedProgress < SPIRAL_END) {
          // STAGE 1: Full Upward Helical Spiral Ascent
          card.mesh.visible = true;
          if (card.material.alphaMap !== null) {
            card.material.alphaMap = null;
            card.material.needsUpdate = true;
          }

          const centerTheta = baseTheta - idx * THETA_SPACING;
          const hoverRadiusOffset = card.hoverLift * 0.28;

          for (let i = 0; i < arr.length; i += 3) {
            const localX = baseArr[i];
            const localY = baseArr[i + 1];
            const u = localX / CARD_ARC_WIDTH;
            const vTheta = centerTheta + u * ANGULAR_SPAN;
            const r = HELIX_RADIUS + hoverRadiusOffset;

            tmpVertex.set(
              r * Math.sin(vTheta),
              vTheta * PITCH_PER_RADIAN + localY,
              r * Math.cos(vTheta)
            );
            arr[i] = tmpVertex.x;
            arr[i + 1] = tmpVertex.y;
            arr[i + 2] = tmpVertex.z;
          }
          posAttr.needsUpdate = true;
          card.geometry.computeBoundingSphere();
          card.geometry.computeBoundingBox();

          evalHelixPoint(centerTheta, 0, spiralWorldPos);
          spiralWorldPos.applyAxisAngle(
            new THREE.Vector3(0, 0, 1),
            HELIX_TILT_Z
          );

          // Depth tint & frustum clipping fade
          const depthNorm = THREE.MathUtils.clamp(
            (spiralWorldPos.z + HELIX_RADIUS) / (HELIX_RADIUS * 2),
            0,
            1
          );
          const shade = THREE.MathUtils.lerp(0.76, 1.0, depthNorm);
          card.material.color.setRGB(shade, shade, shade);

          const bottomFade = smoothstep(-5.8, -4.1, spiralWorldPos.y);
          const topFade = 1 - smoothstep(4.2, 5.8, spiralWorldPos.y);
          const depthOpacity = THREE.MathUtils.lerp(0.58, 1.0, depthNorm);
          card.material.opacity = bottomFade * topFade * depthOpacity;
          card.mesh.visible = card.material.opacity > 0.01;
        } else {
          // STAGE 2: Directional One-by-One Assembly into Centered 5x2 Grid (all 10 cards)
          card.mesh.visible = true;
          if (card.material.alphaMap !== roundedMaskTex) {
            card.material.alphaMap = roundedMaskTex;
            card.material.needsUpdate = true;
          }

          // Staggered arrival window per card (one by one across 10 cards)
          const staggerStart = idx * 0.068;
          const staggerEnd = Math.min(1.0, staggerStart + 0.36);
          const rawCardT = THREE.MathUtils.clamp(
            (gridPhaseRaw - staggerStart) / (staggerEnd - staggerStart),
            0,
            1
          );
          const t = easeOutCubic(rawCardT);

          const slot = getGridSlotPosition(idx);

          // Directional spatial origins:
          // Left side sweeps from Left; Center column rises/drops from Center; Right side sweeps from Right
          let originOffsetX = 0;
          let originOffsetY = -1.4;
          const originOffsetZ = -1.6;
          let originRotX = 0.22;
          let originRotY = 0;
          let originRotZ = 0;

          if (slot.cfg.isMobile) {
            originOffsetX = slot.col === 0 ? -2.4 : 2.4;
            originOffsetY = slot.row < 2 ? 0.5 : -0.5;
            originRotY = slot.col === 0 ? 0.45 : -0.45;
            originRotZ = slot.col === 0 ? 0.08 : -0.08;
          } else if (slot.col < 2) {
            originOffsetX = -3.8;
            originOffsetY = slot.row === 0 ? 0.65 : -0.65;
            originRotY = 0.55;
            originRotZ = 0.12;
          } else if (slot.col === 2) {
            originOffsetX = 0;
            originOffsetY = slot.row === 0 ? 2.4 : -2.4;
            originRotX = slot.row === 0 ? -0.45 : 0.45;
          } else {
            originOffsetX = 3.8;
            originOffsetY = slot.row === 0 ? 0.65 : -0.65;
            originRotY = -0.55;
            originRotZ = -0.12;
          }

          const currentCenterX =
            slot.x + originOffsetX * (1 - t);
          const currentCenterY =
            slot.y + originOffsetY * (1 - t);
          const currentCenterZ =
            slot.z + originOffsetZ * (1 - t) + card.hoverLift * 0.22;

          const hoverScale = slot.cfg.cardScale + card.hoverLift * 0.03;
          eulerTmp.set(
            originRotX * (1 - t),
            originRotY * (1 - t),
            originRotZ * (1 - t)
          );

          for (let i = 0; i < arr.length; i += 3) {
            flatLocalVertex.set(
              baseArr[i] * hoverScale,
              baseArr[i + 1] * hoverScale,
              0
            );
            flatLocalVertex.applyEuler(eulerTmp);
            flatLocalVertex.x += currentCenterX;
            flatLocalVertex.y += currentCenterY;
            flatLocalVertex.z += currentCenterZ;

            // Transform from world space into helixGroup local space (undoing HELIX_TILT_Z)
            flatLocalVertex.applyAxisAngle(
              new THREE.Vector3(0, 0, 1),
              -HELIX_TILT_Z
            );

            arr[i] = flatLocalVertex.x;
            arr[i + 1] = flatLocalVertex.y;
            arr[i + 2] = flatLocalVertex.z;
          }
          posAttr.needsUpdate = true;
          card.geometry.computeBoundingSphere();
          card.geometry.computeBoundingBox();

          card.material.color.setRGB(1, 1, 1);
          card.material.opacity = smoothstep(0.0, 0.25, rawCardT);
          card.mesh.visible = card.material.opacity > 0.01;
        }
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(updateFrame);
    };

    rafId = requestAnimationFrame(updateFrame);

    const handleResize = () => {
      updateCameraFraming();
    };
    window.addEventListener('resize', handleResize);

    // Cleanup WebGL resources on unmount
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);

      cardItems.forEach((c) => {
        c.geometry.dispose();
        c.material.dispose();
        c.texture.dispose();
      });
      meetGeo.dispose();
      meetMat.dispose();
      meetTex.dispose();
      teamGeo.dispose();
      teamMat.dispose();
      teamTex.dispose();
      roundedMaskTex.dispose();
      topRailGeo.dispose();
      bottomRailGeo.dispose();
      railMat.dispose();
      gridDividerGeo.dispose();
      gridDividerMat.dispose();
      renderer.dispose();

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100vh',
        zIndex: 10,
      }}
    />
  );
}

/**
 * Main "Meet the Team" Scroll-Driven Showcase Component
 */
export function MembersShowcase() {
  const outerTrackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [hoveredCard, setHoveredCard] = useState<CardItemData | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardItemData | null>(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });

  // Track pointer position for subtle hover tooltip pill
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setPointerPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // Sync scroll progress directly with the global ReactLenis SmoothScrollProvider
  useEffect(() => {
    const handleScroll = () => {
      const track = outerTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = THREE.MathUtils.clamp(-rect.top, 0, maxScroll);
      progressRef.current = scrolled / maxScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={outerTrackRef}
      className="relative w-full min-h-[600vh] bg-transparent text-white selection:bg-sky-400 selection:text-slate-950"
    >
      {/* Sticky 100vh Studio Stage (no GSAP pin jump, works natively with global Lenis) */}
      <section className="sticky top-0 w-full h-screen overflow-hidden bg-transparent">
        {/* Subtle 1px Top-Left Studio Vector Accent Curves */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-[68vw] max-w-[920px] h-[52vh] z-0 opacity-[0.16]"
          viewBox="0 0 920 520"
          fill="none"
        >
          <path
            d="M -60 190 C 160 175, 340 95, 450 -40"
            stroke="#7dd3fc"
            strokeWidth="1"
          />
          <path
            d="M -40 340 C 240 310, 490 195, 650 -30"
            stroke="#7dd3fc"
            strokeWidth="1"
          />
        </svg>

        {/* Interactive 3D Helical Spiral + 3x2 Grid Assembly Canvas */}
        <HelicalStage
          progressRef={progressRef}
          onHoverCard={setHoveredCard}
          onSelectCard={setSelectedCard}
        />

        {/* Floating Cursor Label on Card Hover */}
        {hoveredCard && !selectedCard && (
          <div
            style={{
              transform: `translate3d(${pointerPos.x + 16}px, ${
                pointerPos.y + 16
              }px, 0)`,
            }}
            className="pointer-events-none fixed top-0 left-0 z-30 hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#071c3d]/90 border border-sky-300/35 text-white text-[11px] font-medium tracking-[0.06em] uppercase shadow-lg backdrop-blur-md transition-opacity duration-150"
          >
            <span className="text-sky-300/80">{hoveredCard.id}</span>
            <span>{hoveredCard.title.split('|')[0].trim()}</span>
            <span className="text-sky-300">↗</span>
          </div>
        )}
      </section>

      {/* Case Study Inspection Modal on Card Click */}
      {selectedCard && (
        <div
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020b18]/75 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-card relative w-full max-w-2xl rounded-2xl bg-[#061529]/95 text-white border border-white/20 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/15">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-sky-300/80">
                  {selectedCard.id} · {selectedCard.category} ({selectedCard.year})
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-medium tracking-[-0.03em] text-white">
                  {selectedCard.title.split('|')[0].trim()}
                </h3>
                {selectedCard.title.split('|')[1] && (
                  <p className="mt-0.5 text-xs text-sky-200/80">
                    {selectedCard.title.split('|')[1].trim()}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.08em] border border-white/25 text-white/90 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 mx-auto w-48 sm:w-full aspect-[3/4] overflow-hidden rounded-xl border border-white/15 bg-[#0a1628]">
                <img
                  src={selectedCard.photoUrl || createCardPreviewDataUrl(selectedCard)}
                  alt={selectedCard.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <p className="text-sm leading-relaxed text-sky-100/80">
                  {selectedCard.summary}
                </p>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-sky-200/60">
                  <span>Vertical Portrait Study</span>
                  <span>3 : 4 Aspect</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
