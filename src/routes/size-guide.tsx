import { createFileRoute } from "@tanstack/react-router";
import { SizeGuideContent } from "@/components/site/SizeGuideContent";

export const Route = createFileRoute("/size-guide")({
  head: () => ({ meta: [{ title: "Size Guide | Janjua Tailors" }] }),
  component: SizeGuidePage,
});

function SizeGuidePage() {
  return <SizeGuideContent />;
}
