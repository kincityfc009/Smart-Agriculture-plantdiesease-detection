import { createFileRoute } from "@tanstack/react-router";
import { FieldleafApp } from "@/components/fieldleaf-app";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <FieldleafApp />;
}
