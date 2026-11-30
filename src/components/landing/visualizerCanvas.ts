import { BUS_PHOTO_DIMENSIONS, type MediaFitMode } from "./visualizerConfig";

interface ExportMockupParams {
  brandLabel: string;
  companyBadge?: string;
  headlineTop: string;
  headlineBottom: string;
  accentHex: string;
  bgImageSrc: string;
  showQr: boolean;
  qrCaption: string;
  showGrowthChart: boolean;
  showBrandBug: boolean;
  uploadedMedia: { url: string; isVideo: boolean } | null;
  fitMode: MediaFitMode;
  isVideoMode: boolean;
  videoEl: HTMLVideoElement | null;
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawStylizedQr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  caption: string
) {
  const pad = 6;
  const words = caption.trim().split(/\s+/);
  const line1 = words.length > 1 ? words[0] : caption;
  const line2 = words.length > 1 ? words.slice(1).join(" ") : "";
  const boxH = size + (caption ? (line2 ? 20 : 12) : 0);
  ctx.save();
  drawRoundedRect(ctx, x, y, size, boxH, 6);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  const inner = size - pad * 2;
  const cells = 11;
  const step = inner / cells;
  ctx.fillStyle = "#0F172A";

  // Deterministic pseudo-QR matrix so exports look crisp and authentic
  const pattern = [
    "11101010111",
    "10100100101",
    "11101110111",
    "00001010000",
    "10110101101",
    "01011011010",
    "11001010101",
    "00001101000",
    "11101010110",
    "10100110011",
    "11101101101",
  ];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (pattern[r][c] === "1") {
        ctx.fillRect(
          x + pad + c * step,
          y + pad + r * step,
          Math.ceil(step - 0.5),
          Math.ceil(step - 0.5)
        );
      }
    }
  }

  if (caption) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#D10046";
    ctx.font = "800 6.5px Inter, sans-serif";
    ctx.fillText(line1, x + size / 2, y + size + 7, size - 6);
    if (line2) {
      ctx.fillStyle = "#0F172A";
      ctx.font = "700 6px Inter, sans-serif";
      ctx.fillText(line2, x + size / 2, y + size + 15, size - 6);
    }
  }
  ctx.restore();
}

function drawMediaFitted(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  srcW: number,
  srcH: number,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  fitMode: MediaFitMode
) {
  ctx.fillStyle = "#08090E";
  ctx.fillRect(sx, sy, sw, sh);

  if (!srcW || !srcH) {
    ctx.drawImage(source, sx, sy, sw, sh);
    return;
  }

  const targetRatio = sw / sh;
  const srcRatio = srcW / srcH;

  if (fitMode === "contain") {
    let dw = sw;
    let dh = sh;
    if (srcRatio > targetRatio) {
      dh = sw / srcRatio;
    } else {
      dw = sh * srcRatio;
    }
    const dx = sx + (sw - dw) / 2;
    const dy = sy + (sh - dh) / 2;
    ctx.drawImage(source, dx, dy, dw, dh);
  } else {
    let cropW = srcW;
    let cropH = srcH;
    if (srcRatio > targetRatio) {
      cropW = srcH * targetRatio;
    } else {
      cropH = srcW / targetRatio;
    }
    const cx = (srcW - cropW) / 2;
    const cy = (srcH - cropH) / 2;
    ctx.drawImage(source, cx, cy, cropW, cropH, sx, sy, sw, sh);
  }
}

export async function exportBusMockupPng(params: ExportMockupParams): Promise<void> {
  const { width, height, screenCanvas } = BUS_PHOTO_DIMENSIONS;
  const { x: sx, y: sy, w: sw, h: sh } = screenCanvas;
  const k = width / 1248;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // 1. Base cleaned Kigali close-up bus photo
  const baseImg = await loadImg("/images/visualizer/bus-closeup-clean.webp?v=hd2");
  ctx.drawImage(baseImg, 0, 0, width, height);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(sx, sy + 24 * k);
  ctx.lineTo(sx + sw, sy);
  ctx.lineTo(sx + sw, sy + sh - 9 * k);
  ctx.lineTo(sx, sy + sh);
  ctx.closePath();
  ctx.clip();

  // 2. Screen content
  if (params.uploadedMedia && !params.uploadedMedia.isVideo) {
    const userImg = await loadImg(params.uploadedMedia.url);
    drawMediaFitted(
      ctx,
      userImg,
      userImg.naturalWidth,
      userImg.naturalHeight,
      sx,
      sy,
      sw,
      sh,
      params.fitMode
    );
  } else if (
    (params.isVideoMode || params.uploadedMedia?.isVideo) &&
    params.videoEl &&
    params.videoEl.readyState >= 2
  ) {
    drawMediaFitted(
      ctx,
      params.videoEl,
      params.videoEl.videoWidth || 1920,
      params.videoEl.videoHeight || 1080,
      sx,
      sy,
      sw,
      sh,
      params.fitMode
    );
  } else {
    // Rich styled campaign screen
    const bgGrad = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    bgGrad.addColorStop(0, "#190616");
    bgGrad.addColorStop(0.55, "#4E042B");
    bgGrad.addColorStop(1, params.accentHex === "#FFFFFF" ? "#8E0541" : params.accentHex);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(sx, sy, sw, sh);

    if (params.bgImageSrc) {
      try {
        const bgImg = await loadImg(params.bgImageSrc);
        ctx.save();
        ctx.globalAlpha = params.headlineTop || params.headlineBottom ? 0.68 : 0.85;
        drawMediaFitted(
          ctx,
          bgImg,
          bgImg.naturalWidth,
          bgImg.naturalHeight,
          sx,
          sy,
          sw,
          sh,
          "cover"
        );
        ctx.restore();
      } catch {
        // Ignore if optional template background image unavailable
      }
    }

    // Diagonal brand ribbon overlay on bottom-left
    const legGrad = ctx.createLinearGradient(sx, sy, sx + sw * 0.85, sy + sh);
    legGrad.addColorStop(0, "rgba(10, 6, 18, 0.88)");
    legGrad.addColorStop(0.55, "rgba(68, 5, 38, 0.56)");
    legGrad.addColorStop(1, "rgba(212, 0, 75, 0.25)");
    ctx.fillStyle = legGrad;
    ctx.fillRect(sx, sy, sw, sh);

    if (params.companyBadge) {
      ctx.save();
      ctx.font = `700 ${Math.round(9.5 * k)}px Inter, sans-serif`;
      const pillText = params.companyBadge.toUpperCase().slice(0, 22);
      const pillW = ctx.measureText(pillText).width + 18 * k;
      const pillX = sx + sw - pillW - 16 * k;
      const pillY = sy + 14 * k;
      ctx.fillStyle = "rgba(10, 15, 28, 0.72)";
      drawRoundedRect(ctx, pillX, pillY, pillW, 20 * k, 10 * k);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(pillText, pillX + pillW / 2, pillY + 13.5 * k);
      ctx.restore();
    }

    // Optional top-left Accelerate Media bug (using official updated symbol & wordmark)
    if (params.showBrandBug) {
      ctx.save();
      try {
        const [symImg, wordImg] = await Promise.all([
          loadImg("/images/brand/accelerate-symbol.png"),
          loadImg("/images/brand/accelerate-wordmark-white.png"),
        ]);
        ctx.drawImage(symImg, sx + 18 * k, sy + 14 * k, 18.7 * k, 14.2 * k);
        ctx.drawImage(wordImg, sx + 40 * k, sy + 14.5 * k, 48 * k, 14.2 * k);
      } catch {
        ctx.fillStyle = "#FF1E42";
        ctx.beginPath();
        ctx.arc(sx + 25 * k, sy + 22 * k, 6 * k, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${Math.round(11 * k)}px Montserrat, sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText("Accelerate", sx + 40 * k, sy + 23 * k);
        ctx.fillStyle = "#F2082A";
        ctx.font = `500 ${Math.round(5.5 * k)}px Montserrat, sans-serif`;
        ctx.fillText("M E D I A", sx + 40 * k, sy + 31 * k);
      }
      ctx.restore();
    }

    // Optional upward growth chart placed cleanly on bottom-right when no QR card is present
    if (params.showGrowthChart && !params.showQr) {
      ctx.save();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3 * k;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(sx + sw - 78 * k, sy + sh - 22 * k);
      ctx.lineTo(sx + sw - 56 * k, sy + sh - 38 * k);
      ctx.lineTo(sx + sw - 42 * k, sy + sh - 30 * k);
      ctx.lineTo(sx + sw - 18 * k, sy + sh - 54 * k);
      ctx.stroke();
      ctx.restore();
    }

    // Campaign headline text aligned cleanly at bottom-left to match live screen preview
    if (params.headlineTop || params.headlineBottom) {
      const maxTextW = params.showQr ? sw * 0.64 : sw * 0.86;
      ctx.save();
      ctx.textAlign = "left";
      ctx.shadowColor = "rgba(0,0,0,0.72)";
      ctx.shadowBlur = 8 * k;
      if (params.headlineTop) {
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `800 ${Math.round(19 * k)}px Montserrat, sans-serif`;
        ctx.fillText(params.headlineTop, sx + 20 * k, sy + sh * 0.72, maxTextW);
      }
      if (params.headlineBottom) {
        ctx.fillStyle = params.accentHex === "#E60050" ? "#FF5C8D" : params.accentHex;
        ctx.font = `800 ${Math.round(18 * k)}px Montserrat, sans-serif`;
        ctx.fillText(params.headlineBottom, sx + 20 * k, sy + sh * 0.85, maxTextW);
      }
      ctx.restore();
    }

    if (params.showQr) {
      drawStylizedQr(ctx, sx + sw - 80 * k, sy + sh - 92 * k, 62 * k, params.qrCaption);
    }
  }

  // Subtle physical monitor glass reflection sheen
  const sheen = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
  sheen.addColorStop(0, "rgba(255,255,255,0.09)");
  sheen.addColorStop(0.35, "rgba(255,255,255,0.02)");
  sheen.addColorStop(1, "rgba(0,0,0,0.08)");
  ctx.fillStyle = sheen;
  ctx.fillRect(sx, sy, sw, sh);

  ctx.restore();

  // 3. Subtle branded presentation badge in bottom-right corner
  ctx.save();
  ctx.fillStyle = "rgba(8, 10, 18, 0.82)";
  drawRoundedRect(ctx, width - 388 * k, height - 46 * k, 368 * k, 30 * k, 15 * k);
  ctx.fill();
  ctx.fillStyle = "#FF294B";
  ctx.font = `700 ${Math.round(11 * k)}px Montserrat, sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText("ACCELERATE MEDIA RWANDA  •  +250 796 883 398", width - 34 * k, height - 27 * k);
  ctx.restore();

  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready.catch(() => {});
  }

  const slug = (params.brandLabel || "campaign")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const fileName = `accelerate-media-mockup-${slug || "campaign"}.png`;

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), "image/png");
  });

  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = fileName;
    link.href = objectUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return;
  }

  const link = document.createElement("a");
  link.download = fileName;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  link.remove();
}
