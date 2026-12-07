import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import "../game/smashdown.css";
import "../game/pixel-menu.css";

const App = lazy(() => import("../game/App"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN - Voxel Demolition" },
      { name: "description", content: "Voxel demolition game." },
      { name: "theme-color", content: "#0b0c11" },
    ],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [client, setClient] = useState(false);
  useEffect(() => setClient(true), []);
  if (!client) return null;
  return (
    <Suspense fallback={null}>
      <App />
    </Suspense>
  );
}
