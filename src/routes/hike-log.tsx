import { createFileRoute } from "@tanstack/react-router";
import { JalanApp } from "@/components/jalan-app";
export const Route = createFileRoute("/hike-log")({
  head: () => ({ meta: [
    { title: "Hike log · Jalan" },
    { name: "description", content: "Hike log for your Singapore hiking adventures with Jalan." },
    { property: "og:title", content: "Hike log · Jalan" },
    { property: "og:description", content: "Explore Singapore on foot with Jalan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" }
  ] }), component: JalanApp,
});
