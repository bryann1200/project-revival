import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/macritchie.jpg.asset.json";
import { JalanApp } from "@/components/jalan-app";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Jalan: hike Singapore" },
    { name: "description", content: "Discover Singapore trails, invite friends, keep a photo hike log and earn badges." },
    { property: "og:title", content: "Jalan: hike Singapore" },
    { property: "og:description", content: "Find your next trail in Singapore." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: hero.url },
    { name: "twitter:image", content: hero.url },
    { name: "twitter:card", content: "summary_large_image" }
  ] }),
  component: JalanApp,
});
