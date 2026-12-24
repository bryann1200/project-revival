import { createFileRoute } from "@tanstack/react-router";
import { JalanApp } from "@/components/jalan-app";
export const Route = createFileRoute("/trails")({
  head: () => ({ meta: [
    { title: "Trails · Jalan" },
    { name: "description", content: "Trails for your Singapore hiking adventures with Jalan." },
    { property: "og:title", content: "Trails · Jalan" },
    { property: "og:description", content: "Explore Singapore on foot with Jalan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" }
  ] }), component: JalanApp,
});
