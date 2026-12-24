import { createFileRoute } from "@tanstack/react-router";
import { JalanApp } from "@/components/jalan-app";
export const Route = createFileRoute("/my-hikes")({
  head: () => ({ meta: [
    { title: "My hikes · Jalan" },
    { name: "description", content: "My hikes for your Singapore hiking adventures with Jalan." },
    { property: "og:title", content: "My hikes · Jalan" },
    { property: "og:description", content: "Explore Singapore on foot with Jalan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" }
  ] }), component: JalanApp,
});
