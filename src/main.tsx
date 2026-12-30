import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import logoImg from "@/assets/logo.jpg";

const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
if (icon) icon.href = logoImg;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
