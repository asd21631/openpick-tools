import JSZip from 'jszip';
import { PDFDocument } from 'pdf-lib';

export interface ProcessImageOptions {
  targetKb?: number;
  width?: number;
  height?: number;
  format?: 'image/jpeg' | 'image/webp' | 'image/png';
  fit?: 'cover' | 'contain';
}

export interface ProcessedResult {
  filename: string;
  blob: Blob;
  width: number;
  height: number;
  sizeBytes: number;
  metTarget: boolean;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode image'));
      },
      mime,
      quality,
    );
  });
}

function drawToCanvas(
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  fit: 'cover' | 'contain',
  fillWhite: boolean,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(targetW));
  canvas.height = Math.max(1, Math.round(targetH));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  if (fillWhite) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const srcRatio = img.naturalWidth / img.naturalHeight;
  const dstRatio = canvas.width / canvas.height;

  if (fit === 'cover') {
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    if (srcRatio > dstRatio) {
      sw = img.naturalHeight * dstRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dstRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  } else {
    let dw = canvas.width;
    let dh = canvas.height;
    let dx = 0;
    let dy = 0;
    if (srcRatio > dstRatio) {
      dh = canvas.width / srcRatio;
      dy = (canvas.height - dh) / 2;
    } else {
      dw = canvas.height * srcRatio;
      dx = (canvas.width - dw) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  return canvas;
}

export async function processImage(
  file: File,
  opts: ProcessImageOptions,
): Promise<ProcessedResult> {
  const img = await loadImage(file);
  const mime = opts.format ?? 'image/jpeg';
  const fillWhite = mime === 'image/jpeg';
  const fit = opts.fit ?? 'contain';

  let outW = opts.width && opts.width > 0 ? opts.width : img.naturalWidth;
  let outH = opts.height && opts.height > 0 ? opts.height : img.naturalHeight;

  const targetBytes = opts.targetKb && opts.targetKb > 0 ? opts.targetKb * 1024 : null;

  let canvas = drawToCanvas(img, outW, outH, fit, fillWhite);
  let bestBlob = await canvasToBlob(canvas, mime, 0.92);

  if (targetBytes && bestBlob.size > targetBytes) {
    // Binary search on quality for lossy formats
    if (mime === 'image/jpeg' || mime === 'image/webp') {
      let low = 0.08;
      let high = 0.92;
      let candidate: Blob | null = null;

      for (let i = 0; i < 8; i++) {
        const mid = (low + high) / 2;
        const blob = await canvasToBlob(canvas, mime, mid);
        if (blob.size <= targetBytes) {
          candidate = blob;
          low = mid;
        } else {
          high = mid;
        }
      }

      if (candidate) {
        bestBlob = candidate;
      } else {
        bestBlob = await canvasToBlob(canvas, mime, 0.08);
      }
    }

    // If still above target and dimensions weren't strictly locked, scale down gradually
    let scale = 0.85;
    while (bestBlob.size > targetBytes && !opts.width && !opts.height && scale > 0.2) {
      outW = Math.max(64, Math.round(img.naturalWidth * scale));
      outH = Math.max(64, Math.round(img.naturalHeight * scale));
      canvas = drawToCanvas(img, outW, outH, fit, fillWhite);
      bestBlob = await canvasToBlob(canvas, mime, 0.72);
      scale *= 0.8;
    }
  }

  const ext = mime === 'image/webp' ? 'webp' : mime === 'image/png' ? 'png' : 'jpg';
  const baseName = file.name.replace(/\.[^.]+$/, '');
  return {
    filename: `${baseName}_converted.${ext}`,
    blob: bestBlob,
    width: canvas.width,
    height: canvas.height,
    sizeBytes: bestBlob.size,
    metTarget: targetBytes ? bestBlob.size <= targetBytes : true,
  };
}

export async function imagesToA4Pdf(files: File[]): Promise<ProcessedResult> {
  const pdfDoc = await PDFDocument.create();
  const A4_W = 595.28;
  const A4_H = 841.89;
  const MARGIN = 28;

  for (const file of files) {
    const img = await loadImage(file);
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, 'contain', true);
    const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', 0.9);
    const bytes = await jpegBlob.arrayBuffer();
    const embedded = await pdfDoc.embedJpg(bytes);

    const page = pdfDoc.addPage([A4_W, A4_H]);
    const maxW = A4_W - MARGIN * 2;
    const maxH = A4_H - MARGIN * 2;
    const ratio = Math.min(maxW / embedded.width, maxH / embedded.height);
    const drawW = embedded.width * ratio;
    const drawH = embedded.height * ratio;

    page.drawImage(embedded, {
      x: (A4_W - drawW) / 2,
      y: (A4_H - drawH) / 2,
      width: drawW,
      height: drawH,
    });
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  return {
    filename: 'images_a4.pdf',
    blob,
    width: Math.round(A4_W),
    height: Math.round(A4_H),
    sizeBytes: blob.size,
    metTarget: true,
  };
}

export async function heicToJpg(file: File): Promise<ProcessedResult> {
  const { default: heic2any } = await import('heic2any');
  const converted = await heic2any({
    blob: file,
    toType: 'image/jpeg',
    quality: 0.9,
  });
  const blob = Array.isArray(converted) ? converted[0] : converted;
  const img = await loadImage(new File([blob], 'temp.jpg', { type: 'image/jpeg' }));
  const baseName = file.name.replace(/\.[^.]+$/, '');

  return {
    filename: `${baseName}.jpg`,
    blob,
    width: img.naturalWidth,
    height: img.naturalHeight,
    sizeBytes: blob.size,
    metTarget: true,
  };
}

export async function pdfToJpgs(file: File): Promise<ProcessedResult[]> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  const data = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data }).promise;
  const baseName = file.name.replace(/\.[^.]+$/, '');
  const results: ProcessedResult[] = [];

  for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
    results.push({
      filename: `${baseName}_page_${pageNum}.jpg`,
      blob,
      width: canvas.width,
      height: canvas.height,
      sizeBytes: blob.size,
      metTarget: true,
    });
  }

  return results;
}

export async function createZipBlob(items: ProcessedResult[]): Promise<Blob> {
  const zip = new JSZip();
  for (const item of items) {
    zip.file(item.filename, item.blob);
  }
  return zip.generateAsync({ type: 'blob' });
}
