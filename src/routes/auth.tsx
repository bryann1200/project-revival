import { createFileRoute } from "@tanstack/react-router";
import { JalanAuth } from "@/components/jalan-auth";
import { safeReturnPath } from "@/lib/jalan-access";
export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { returnTo?: string } => typeof search["returnTo"] === "string" ? { returnTo: safeReturnPath(search["returnTo"]) } : {},
  head: () => ({ meta: [
    { title: "Sign in · Jalan" },
    { name: "description", content: "Sign in to Jalan to explore Singapore trails in depth, save routes and share your hikes." },
    { property: "og:title", content: "Sign in · Jalan" },
    { property: "og:description", content: "Your next Singapore adventure starts here." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" }
  ] }),
  component: AuthPage,
});
function AuthPage() {
  const { returnTo } = Route.useSearch();
  return <JalanAuth returnTo={returnTo ?? "/trails"} />;
}
