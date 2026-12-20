import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app.tsx";
import { resolveTheme } from "./preferences";

document.documentElement.dataset.theme = resolveTheme(
  new URLSearchParams(window.location.search).get("theme"),
);

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing application root");
}
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
