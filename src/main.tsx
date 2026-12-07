import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App.tsx";
import "./styles/global.css";
import "./styles/loudwave.css";

// Dark by default; open any page with ?theme=light to see the light theme.
const requestedTheme = new URLSearchParams(window.location.search).get("theme");
document.documentElement.dataset.theme = requestedTheme === "light" ? "light" : "dark";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
