import { createFileRoute } from "@tanstack/react-router";
import { SizeGuideContent } from "@/components/site/SizeGuideContent";

export const Route = createFileRoute("/sizing")({
  head: () => ({ meta: [{ title: "Sizing | Janjua Tailors" }] }),
  component: SizingPage,
});

function SizingPage() {
  return <SizeGuideContent />;
}
