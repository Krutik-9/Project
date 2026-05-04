import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import "./global.css";
import { initAnimations } from "./animations.js";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

// ─── Viewport Scale System ─────────────────────────────────────────────────────
// Design is pixel-perfect at 1440px. We scale it proportionally on desktop.
// On mobile (≤766px) we do NOT scale — CSS rem scaling handles it via global.css.
// ─────────────────────────────────────────────────────────────────────────────

const DESIGN_WIDTH = 1440;
const MOBILE_BREAKPOINT = 766;

function applyViewportScale() {
  const appRoot = document.getElementById("root");
  const inner = appRoot && appRoot.firstElementChild;
  if (!inner) return;

  const vw = window.innerWidth;

  if (vw <= MOBILE_BREAKPOINT) {
    // Mobile: clear all JS-applied scaling — CSS handles it
    inner.style.transform = "";
    inner.style.transformOrigin = "";
    inner.style.width = "";
    inner.style.minWidth = "";
    inner.style.maxWidth = "";
    inner.style.overflowX = "";
    appRoot.style.height = "";
    appRoot.style.overflow = "";
    appRoot.style.width = "";
    appRoot.style.maxWidth = "";
    appRoot.style.minWidth = "";
    // Clear any html/body overrides from previous runs
    document.documentElement.style.width = "";
    document.documentElement.style.overflowX = "";
    document.documentElement.style.fontSize = "";
    document.body.style.width = "";
    document.body.style.overflowX = "";
    return;
  }

  // Desktop — clear mobile overrides and apply desktop scale
  document.documentElement.style.fontSize = "";
  document.documentElement.style.width = "";
  document.documentElement.style.overflowX = "";
  document.body.style.width = "";
  document.body.style.overflowX = "";
  appRoot.style.width = "";
  appRoot.style.maxWidth = "";
  appRoot.style.minWidth = "";
  appRoot.style.overflowX = "";

  const scale = vw / DESIGN_WIDTH;
  inner.style.transformOrigin = "top left";
  inner.style.transform = `scale(${scale})`;
  inner.style.width = DESIGN_WIDTH + "px";
  inner.style.minWidth = DESIGN_WIDTH + "px";
  inner.style.maxWidth = DESIGN_WIDTH + "px";
  inner.style.overflowX = "hidden";

  requestAnimationFrame(() => {
    const scaledHeight = inner.scrollHeight * scale;
    appRoot.style.height = scaledHeight + "px";
    appRoot.style.overflow = "visible";
  });
}

let _timer = null;
function debounced() {
  clearTimeout(_timer);
  _timer = setTimeout(applyViewportScale, 16);
}

window.addEventListener("resize", debounced);

const ro = new ResizeObserver(debounced);

const boot = setInterval(() => {
  const appRoot = document.getElementById("root");
  const inner = appRoot && appRoot.firstElementChild;
  if (inner) {
    clearInterval(boot);
    applyViewportScale();
    ro.observe(inner);
    window.addEventListener("load", applyViewportScale);
    setTimeout(initAnimations, 400);
  }
}, 50);

reportWebVitals();
