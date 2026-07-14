"use client";

import { useEffect, useRef, useState } from "react";

export interface CursorState {
  x: number;
  y: number;

  smoothX: number;
  smoothY: number;

  speed: number;
  angle: number;

  visible: boolean;
  clicked: boolean;

  hovering: boolean;
  hoveredElement: HTMLElement | null;
}

export default function useCursorEngine(): CursorState {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,

    smoothX: -100,
    smoothY: -100,

    speed: 0,
    angle: 0,

    visible: false,
    clicked: false,

    hovering: false,
    hoveredElement: null,
  });

  const target = useRef({
    x: -100,
    y: -100,
  });

  const smooth = useRef({
    x: -100,
    y: -100,
  });

  const previous = useRef({
    x: -100,
    y: -100,
    time: performance.now(),
  });

  const hoveredElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let animationFrame = 0;

    //----------------------------------------
    // Mouse Move
    //----------------------------------------

    const mouseMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      const now = performance.now();

      const dx = e.clientX - previous.current.x;
      const dy = e.clientY - previous.current.y;

      const dt = Math.max(now - previous.current.time, 1);

      const speed =
        Math.sqrt(dx * dx + dy * dy) / dt;

      const angle =
        Math.atan2(dy, dx) *
        (180 / Math.PI);

      previous.current = {
        x: e.clientX,
        y: e.clientY,
        time: now,
      };

      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        speed,
        angle,
      }));
    };

    //----------------------------------------
    // Visibility
    //----------------------------------------

    const enter = () =>
      setCursor((p) => ({
        ...p,
        visible: true,
      }));

    const leave = () =>
      setCursor((p) => ({
        ...p,
        visible: false,
      }));

    //----------------------------------------
    // Mouse Click
    //----------------------------------------

    const down = () =>
      setCursor((p) => ({
        ...p,
        clicked: true,
      }));

    const up = () =>
      setCursor((p) => ({
        ...p,
        clicked: false,
      }));

    //----------------------------------------
    // Hover Detection
    //----------------------------------------

    const updateHover = (e: MouseEvent) => {
      const element = (e.target as HTMLElement)?.closest(
        "button, a"
      ) as HTMLElement | null;

      hoveredElement.current = element;

      setCursor((prev) => ({
        ...prev,
        hovering: !!element,
        hoveredElement: element,
      }));
    };

    //----------------------------------------
    // Smooth Animation Loop
    //----------------------------------------

    const animate = () => {
      smooth.current.x +=
        (target.current.x - smooth.current.x) * 0.18;

      smooth.current.y +=
        (target.current.y - smooth.current.y) * 0.18;

      setCursor((prev) => ({
        ...prev,
        smoothX: smooth.current.x,
        smoothY: smooth.current.y,
      }));

      animationFrame =
        requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener(
      "mousemove",
      mouseMove
    );

    window.addEventListener(
      "mousemove",
      updateHover
    );

    window.addEventListener(
      "mouseenter",
      enter
    );

    window.addEventListener(
      "mouseleave",
      leave
    );

    window.addEventListener(
      "mousedown",
      down
    );

    window.addEventListener(
      "mouseup",
      up
    );

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener(
        "mousemove",
        mouseMove
      );

      window.removeEventListener(
        "mousemove",
        updateHover
      );

      window.removeEventListener(
        "mouseenter",
        enter
      );

      window.removeEventListener(
        "mouseleave",
        leave
      );

      window.removeEventListener(
        "mousedown",
        down
      );

      window.removeEventListener(
        "mouseup",
        up
      );
    };
  }, []);

  return cursor;
}