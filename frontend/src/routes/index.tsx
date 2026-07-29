import { createFileRoute, redirect } from "@tanstack/react-router";

// Demo entry point: land straight on the operations dashboard.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});
