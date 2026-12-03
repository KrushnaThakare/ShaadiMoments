"use client";

import { isVideoOverlayFormat, type MotionAssetEntry } from "@/lib/motion/asset-registry";
import { Lottie, type LottieHandle } from "lottie-react";
import { useEffect, useRef } from "react";

export function MotionAssetLivePreview({ asset }: { asset: MotionAssetEntry }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lottieRef = useRef<LottieHandle>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    void v.play().catch(() => undefined);
  }, [asset.id]);

  if (isVideoOverlayFormat(asset.format) && asset.src) {
    const screen =
      asset.blendMode === "screen" ||
      asset.format === "mp4" ||
      !/bg-amber|vignette|curtain/.test(asset.id);
    return (
      <video
        ref={videoRef}
        src={asset.src}
        muted
        loop
        playsInline
        className={`h-full w-full rounded-md bg-transparent ${screen ? "object-contain mix-blend-screen" : "object-cover"}`}
      />
    );
  }

  if (asset.format === "lottie" && asset.src) {
    return <Lottie lottieRef={lottieRef} src={asset.src} loop autoplay className="h-full w-full" />;
  }

  if (asset.format === "gsap-preset") {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-md bg-gradient-to-br from-[#1a1412] to-[#2a2018] text-[10px] text-champagne/80">
        GSAP · {asset.name}
      </div>
    );
  }

  return null;
}