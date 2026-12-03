"use client";

import type { InvitationCanvasLayout } from "@/lib/invitation/canvas-types";
import { mergeEditorSections } from "@/lib/motion/motion-mapper";
import type { MotionAssetEntry } from "@/lib/motion/asset-registry";
import type { InvitationMotionTimeline } from "@/lib/motion/motion-types";
import type { InvitationStory } from "@/lib/story/story-types";
import type { EditorEventItem, InvitationDocument } from "@/lib/invitation/types";
import { payloadFromDocument } from "@/lib/invitation/db-mapper";
import type { Visibility } from "@prisma/client";
import { useCallback, useEffect, useRef, useState } from "react";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

interface UseInvitationEditorOptions {
  invitationId: string;
  initialTitle: string;
  initialSlug: string;
  initialVisibility: Visibility;
  initialDocument: InvitationDocument;
  initialEvents: EditorEventItem[];
  initialCanvas: InvitationCanvasLayout;
  initialMotion: InvitationMotionTimeline;
  initialStory: InvitationStory;
  initialMotionUploads: MotionAssetEntry[];
  initialStatus: string;
}

export function useInvitationEditor({
  invitationId,
  initialTitle,
  initialSlug,
  initialVisibility,
  initialDocument,
  initialEvents,
  initialCanvas,
  initialMotion,
  initialStory,
  initialMotionUploads,
  initialStatus,
}: UseInvitationEditorOptions) {
  const [title, setTitle] = useState(initialTitle);
  const [slug, setSlug] = useState(initialSlug);
  const [visibility, setVisibility] = useState<Visibility>(initialVisibility);
  const [document, setDocument] = useState<InvitationDocument>(initialDocument);
  const [events, setEvents] = useState<EditorEventItem[]>(initialEvents);
  const [canvasLayout, setCanvasLayout] = useState<InvitationCanvasLayout>(initialCanvas);
  const [motionTimeline, setMotionTimeline] = useState<InvitationMotionTimeline>(initialMotion);
  const [story, setStory] = useState<InvitationStory>(initialStory);
  const [motionUploads, setMotionUploads] = useState<MotionAssetEntry[]>(initialMotionUploads);
  const [status, setStatus] = useState(initialStatus);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [dirty, setDirty] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const serializedRef = useRef<string>("");
  const skipAutosaveOnce = useRef(true);

  const buildPayload = useCallback(() => {
    const payload = payloadFromDocument(document);
    return {
      title,
      ...payload,
      sections: mergeEditorSections({
        layoutMode: document.settings.layoutMode,
        journeyMode: document.settings.journeyMode,
        canvas: canvasLayout,
        motion: motionTimeline,
        story,
        motionUploads,
      }),
    };
  }, [canvasLayout, document, motionTimeline, motionUploads, story, title]);

  const saveNow = useCallback(async () => {
    setSaveStatus("saving");
    const body = buildPayload();
    const res = await fetch(`/api/invitations/${invitationId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      setSaveStatus("error");
      return false;
    }

    const data = (await res.json()) as { lastSavedAt?: string };
    serializedRef.current = JSON.stringify(body);
    setDirty(false);
    setSaveStatus("saved");
    if (data.lastSavedAt) setLastSavedAt(data.lastSavedAt);
    return true;
  }, [buildPayload, invitationId]);

  useEffect(() => {
    const body = buildPayload();
    const next = JSON.stringify(body);
    if (skipAutosaveOnce.current) {
      skipAutosaveOnce.current = false;
      serializedRef.current = next;
      return;
    }
    if (next === serializedRef.current) return;

    setDirty(true);
    setSaveStatus("idle");
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      void saveNow();
    }, 1500);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [buildPayload, saveNow]);

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const savePrivacy = useCallback(
    async (opts: {
      slug?: string;
      visibility?: Visibility;
      accessPassword?: string;
      clearAccessPassword?: boolean;
    }) => {
      const res = await fetch(`/api/invitations/${invitationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(opts),
      });
      if (!res.ok) return false;
      if (opts.slug) setSlug(opts.slug);
      if (opts.visibility) setVisibility(opts.visibility);
      return true;
    },
    [invitationId],
  );

  const publish = useCallback(async () => {
    if (dirty) await saveNow();
    const res = await fetch(`/api/invitations/${invitationId}/publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { publicUrl: string; status: string };
    setStatus(data.status);
    return data.publicUrl;
  }, [dirty, invitationId, saveNow, visibility]);

  const unpublish = useCallback(async () => {
    const res = await fetch(`/api/invitations/${invitationId}/unpublish`, { method: "POST" });
    if (!res.ok) return false;
    const data = (await res.json()) as { status: string };
    setStatus(data.status);
    return true;
  }, [invitationId]);

  const refreshEvents = useCallback(async () => {
    const res = await fetch(`/api/invitations/${invitationId}/events`);
    if (!res.ok) return;
    const data = (await res.json()) as {
      events: Array<{
        id: string;
        name: string;
        category: string | null;
        eventDate: string | null;
        startTime: string | null;
        venueName: string | null;
        address: string | null;
        mapsUrl: string | null;
        visible: boolean;
        sortOrder: number;
      }>;
    };
    setEvents(
      data.events.map((e) => ({
        id: e.id,
        name: e.name,
        category: e.category,
        eventDate: e.eventDate,
        startTime: e.startTime,
        venueName: e.venueName,
        address: e.address,
        mapsUrl: e.mapsUrl,
        visible: e.visible,
        sortOrder: e.sortOrder,
      })),
    );
  }, [invitationId]);

  return {
    title,
    setTitle,
    slug,
    setSlug,
    visibility,
    setVisibility,
    document,
    setDocument,
    events,
    setEvents,
    canvasLayout,
    setCanvasLayout,
    motionTimeline,
    setMotionTimeline,
    story,
    setStory,
    motionUploads,
    setMotionUploads,
    status,
    saveStatus,
    dirty,
    lastSavedAt,
    saveNow,
    savePrivacy,
    publish,
    unpublish,
    refreshEvents,
  };
}