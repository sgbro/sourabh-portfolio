import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";

// Binary "matrix" rain drawn on a fixed, full-viewport canvas behind the page.
const GLYPHS = "01";
const FONT_SIZE = 16; // px, also the column width
const FRAME_MS = 55; // ~18 fps is enough for the rain and keeps CPU low
const COLOR = "#39ff88";
const BG_FADE = "rgba(10, 11, 13, 0.12)"; // page background, low alpha, leaves trails

const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let drops = [];
    let rafId = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_SIZE}px 'JetBrains Mono', monospace`;
      const columns = Math.ceil(width / FONT_SIZE);
      // Start each column at a random height so the screen fills quickly.
      drops = Array.from({ length: columns }, () => Math.random() * -40);
      ctx.fillStyle = "#0a0b0d";
      ctx.fillRect(0, 0, width, height);
    };

    const step = () => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = BG_FADE;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = COLOR;
      for (let i = 0; i < drops.length; i += 1) {
        const y = drops[i] * FONT_SIZE;
        // Mostly dim, with the occasional bright "head" character.
        ctx.globalAlpha = Math.random() < 0.08 ? 0.85 : 0.3;
        ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * FONT_SIZE, y);
        if (y > height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t) => {
      rafId = requestAnimationFrame(loop);
      if (t - last < FRAME_MS) return;
      last = t;
      step();
    };

    const start = () => {
      cancelAnimationFrame(rafId);
      if (reduceMotion.matches) {
        // Draw a still frame of scattered digits instead of animating.
        for (let i = 0; i < 60; i += 1) step();
        return;
      }
      rafId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else start();
    };

    const handleResize = () => {
      resize();
      start();
    };

    resize();
    start();
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export default MatrixRain;
