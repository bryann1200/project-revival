import { createFileRoute } from "@tanstack/react-router";
import { JalanAuth } from "@/components/jalan-auth";
export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset password · Jalan" },
    { name: "description", content: "Securely choose a new password for your Jalan hiking account." },
    { property: "og:title", content: "Reset password · Jalan" },
    { property: "og:description", content: "Get back to your next adventure with Jalan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" }
  ] }), component: ResetPage,
});
function ResetPage() { return <JalanAuth reset />; }
