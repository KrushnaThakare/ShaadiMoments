"use client";

import { MotionPreview } from "@/components/motion/motion-preview";
import { InvitationRenderer } from "@/components/invitation/invitation-renderer";
import { PublicRsvpForm } from "@/components/invitation/public-rsvp-form";
import { CanvasStage } from "@/components/canvas/canvas-stage";
import { getMotionAssetById, isVideoOverlayFormat, type MotionAssetEntry } from "@/lib/motion/asset-registry";
import { defaultMotionTimeline, type InvitationMotionTimeline } from "@/lib/motion/motion-types";
import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import type { EditorEventItem, GalleryImage, InvitationDocument } from "@/lib/invitation/types";
import type { InvitationStory, StoryScene } from "@/lib/story/story-types";
import { useCallback, useMemo, useState } from "react";

interface StoryJourneyProps {
  document: InvitationDocument;
  story: InvitationStory;
  globalMotion: InvitationMotionTimeline;
  customMotionAssets?: MotionAssetEntry[];
  canvasLayout: InvitationCanvasLayout | null;
  events: EditorEventItem[];
  gallery: GalleryImage[];
  slug: string;
  onJourneyStart?: () => void;
}

export function StoryJourney({
  document,
  story,
  globalMotion,
  customMotionAssets = [],
  canvasLayout,
  events,
  gallery,
  slug,
  onJourneyStart,
}: StoryJourneyProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [journeyStarted, setJourneyStarted] = useState(false);

  const scene = story.scenes[sceneIndex];
  const useCanvas = Boolean(
    document.settings.layoutMode === "canvas" && canvasLayout && canvasLayout.blocks.length > 0,
  );

  const sceneMotion: InvitationMotionTimeline = useMemo(() => {
    if (scene?.motion?.layers?.length) {
      return {
        ...defaultMotionTimeline(),
        enabled: true,
        durationMs: scene.motion.durationMs,
        layers: scene.motion.layers,
        aspectRatio: globalMotion.aspectRatio ?? "9:16",
      };
    }
  if (globalMotion.enabled && globalMotion.layers.length > 0) {
      return globalMotion;
    }
    return { ...defaultMotionTimeline(), enabled: false, layers: [] };
  }, [globalMotion, scene]);

  const goNext = useCallback(() => {
    if (sceneIndex >= story.scenes.length - 1) return;
    const nextScene = story.scenes[sceneIndex + 1];
    const transitionId = nextScene?.transitionInAssetId;
    const asset = transitionId ? getMotionAssetById(transitionId, customMotionAssets) : null;

    if (!journeyStarted) {
      setJourneyStarted(true);
      onJourneyStart?.();
    }

    if (asset?.src && isVideoOverlayFormat(asset.format)) {
      setTransitioning(true);
      window.setTimeout(() => {
        setTransitioning(false);
        setSceneIndex((i) => Math.min(i + 1, story.scenes.length - 1));
      }, asset.durationMs ?? 1800);
      return;
    }

    setSceneIndex((i) => Math.min(i + 1, story.scenes.length - 1));
  }, [customMotionAssets, journeyStarted, onJourneyStart, sceneIndex, story.scenes]);

  if (!scene) return null;

  return (
    <div className="mx-auto w-full max-w-md px-2 py-6">
      {transitioning ? (
        <TransitionSplash
          assetId={story.scenes[sceneIndex + 1]?.transitionInAssetId}
          customMotionAssets={customMotionAssets}
        />
      ) : (
        <MotionPreview timeline={sceneMotion} customMotionAssets={customMotionAssets} autoPlay frameAspect>
          <StorySceneView
            scene={scene}
            document={document}
            useCanvas={useCanvas}
            canvasLayout={canvasLayout}
            events={events}
            gallery={gallery}
            slug={slug}
            onContinue={goNext}
            isLast={sceneIndex >= story.scenes.length - 1}
          />
        </MotionPreview>
      )}
      <p className="mt-3 text-center text-[10px] text-muted">
        Scene {sceneIndex + 1} of {story.scenes.length}
      </p>
    </div>
  );
}

function TransitionSplash({
  assetId,
  customMotionAssets,
}: {
  assetId?: string;
  customMotionAssets?: MotionAssetEntry[];
}) {
  const asset = assetId ? getMotionAssetById(assetId, customMotionAssets) : null;
  if (!asset?.src) return <div className="aspect-[9/16] w-full rounded-xl bg-charcoal/10" />;
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-black">
      <video src={asset.src} autoPlay muted playsInline className="h-full w-full object-cover mix-blend-screen" />
    </div>
  );
}

function StorySceneView({
  scene,
  document,
  useCanvas,
  canvasLayout,
  events,
  gallery,
  slug,
  onContinue,
  isLast,
}: {
  scene: StoryScene;
  document: InvitationDocument;
  useCanvas: boolean;
  canvasLayout: InvitationCanvasLayout | null;
  events: EditorEventItem[];
  gallery: GalleryImage[];
  slug: string;
  onContinue: () => void;
  isLast: boolean;
}) {
  const { design, couple } = document;
  const headingStyle = { color: design.headingColor, fontFamily: design.headingFont };
  const bodyStyle = { color: design.bodyColor };

  if (scene.kind === "full-invite") {
    return (
      <div className="min-h-[60vh] bg-white p-2">
        {useCanvas && canvasLayout ? <CanvasStage layout={canvasLayout} /> : null}
        <InvitationRenderer
          document={document}
          events={events}
          gallery={gallery}
          showRsvp={false}
          hideOpeningBanner
          showHero={!useCanvas}
        />
        {document.settings.rsvpEnabled !== false ? (
          <PublicRsvpForm slug={slug} settings={document.settings} />
        ) : null}
      </div>
    );
  }

  if (scene.kind === "rsvp") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white p-6 text-center">
        <PublicRsvpForm slug={slug} settings={document.settings} />
      </div>
    );
  }

  return (
    <div
      className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-12 text-center"
      style={{ backgroundColor: design.backgroundColor }}
    >
      {scene.imageUrl ? (
        <div className="mb-6 w-full max-w-xs overflow-hidden rounded-2xl shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene.imageUrl} alt="" className="h-auto w-full object-cover" />
        </div>
      ) : null}

      {scene.kind === "gate" ? (
        <p className="text-xs uppercase tracking-[0.35em]" style={{ color: design.accentColor }}>
          {scene.title}
        </p>
      ) : (
        <h1 className="heading-display text-2xl md:text-3xl" style={headingStyle}>
          {scene.title || couple.coupleDisplayName || `${couple.brideName} & ${couple.groomName}`}
        </h1>
      )}

      {scene.subtitle ? (
        <p className="mt-3 text-sm" style={{ color: design.accentColor }}>
          {scene.subtitle}
        </p>
      ) : null}
      {scene.body ? (
        <p className="mt-4 max-w-sm text-sm leading-relaxed" style={bodyStyle}>
          {scene.body}
        </p>
      ) : null}

      {!isLast && scene.buttonLabel ? (
        <button
          type="button"
          onClick={onContinue}
          className="mt-10 rounded-full px-8 py-3 text-sm font-medium text-white shadow-lg"
          style={{ backgroundColor: design.buttonColor }}
        >
          {scene.buttonLabel}
        </button>
      ) : null}
    </div>
  );
}