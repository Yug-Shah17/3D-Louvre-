"use client";

import { useEffect, useState } from "react";

export function useWebGLSupport() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true })
      ?? canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    const frame = window.requestAnimationFrame(() => setSupported(Boolean(context)));
    const extension = context?.getExtension("WEBGL_lose_context");
    extension?.loseContext();
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return supported;
}
