import { toCanvas } from "html-to-image";

export type ReelsExportProgress = {
  frame: number;
  totalFrames: number;
};

export async function exportReelsPreviewWebm(opts: {
  stageEl: HTMLElement;
  durationMs: number;
  fps?: number;
  setTimeMs: (ms: number) => Promise<void> | void;
  onProgress?: (p: ReelsExportProgress) => void;
}): Promise<Blob> {
  const fps = opts.fps ?? 24;
  const totalFrames = Math.max(1, Math.round((opts.durationMs / 1000) * fps));
  const rect = opts.stageEl.getBoundingClientRect();
  const width = Math.max(360, Math.round(rect.width));
  const height = Math.max(640, Math.round(rect.height));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : "video/webm";

  const stream = canvas.captureStream(fps);
  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 4_500_000,
  });

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  recorder.start(1000 / fps);

  for (let frame = 0; frame < totalFrames; frame++) {
    const timeMs = (frame / fps) * 1000;
    await opts.setTimeMs(timeMs);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    const frameCanvas = await toCanvas(opts.stageEl, {
      width,
      height,
      canvasWidth: width,
      canvasHeight: height,
      pixelRatio: 1,
      cacheBust: true,
    });

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(frameCanvas, 0, 0, width, height);
    opts.onProgress?.({ frame: frame + 1, totalFrames });
  }

  recorder.stop();
  await stopped;

  return new Blob(chunks, { type: mimeType });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}