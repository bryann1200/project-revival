import { createFileRoute, redirect, notFound } from "@tanstack/react-router";
export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    switch (params._splat) {
      case "index.html": throw redirect({ to: "/", statusCode: 301 });
      case "trails.html": throw redirect({ to: "/trails", statusCode: 301 });
      case "my-hikes.html": throw redirect({ to: "/my-hikes", statusCode: 301 });
      case "hike-log.html": throw redirect({ to: "/hike-log", statusCode: 301 });
      case "party.html": throw redirect({ to: "/party", statusCode: 301 });
      case "badges.html": throw redirect({ to: "/badges", statusCode: 301 });
      default: throw notFound();
    }
  },
});
