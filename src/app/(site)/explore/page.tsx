import { TemplateGallery } from "@/components/explore/template-gallery";
import { Suspense } from "react";

export const metadata = {
  title: "Explore Invitations",
  description: "Browse premium digital wedding invitation templates by culture, style, and language.",
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-24 text-center text-muted">Loading designs…</div>
      }
    >
      <TemplateGallery />
    </Suspense>
  );
}