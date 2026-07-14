"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function Cursor() {
  // ------------------------------
  // Mouse Position
  // ------------------------------

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Cursor visible?
  const [visible, setVisible] = useState(false);

  // Mouse button state
  const [clicked, setClicked] = useState(false);

  // Hovering over interactive element?
  const [hovering, setHovering] = useState(false);

  // ------------------------------
  // Velocity
  // ------------------------------

  const velocity = useRef(0);

  const last = useRef({
    x: 0,
    y: 0,
    time: performance.now(),
  });

  // ------------------------------
  // Springs
  // ------------------------------

  const ringX = useSpring(mouseX, {
    stiffness: 550,
    damping: 32,
    mass: 0.35,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 550,
    damping: 32,
    mass: 0.35,
  });

  const glowX = useSpring(mouseX, {
    stiffness: 160,
    damping: 24,
    mass: 0.7,
  });

  const glowY = useSpring(mouseY, {
    stiffness: 160,
    damping: 24,
    mass: 0.7,
  });

  // ------------------------------
  // Scale values
  // ------------------------------

  const ringScale = useMotionValue(1);

  const coreScale = useMotionValue(1);

  const stretchX = useMotionValue(1);

  const stretchY = useMotionValue(1);

  // ------------------------------
  // Rotation

  const rotation = useMotionValue(0);
    // ------------------------------
  // Mouse Events
  // ------------------------------

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visible) {
        setVisible(true);
      }

      // --------------------------
      // Velocity Calculation
      // --------------------------

      const now = performance.now();

      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;

      const dt = Math.max(now - last.current.time, 1);

      const speed = Math.sqrt(dx * dx + dy * dy) / dt;

      velocity.current = speed;

      last.current = {
        x: e.clientX,
        y: e.clientY,
        time: now,
      };

      // --------------------------
      // Rotation
      // --------------------------

      const angle =
        Math.atan2(dy, dx) * (180 / Math.PI);

      rotation.set(angle);

      // --------------------------
      // Stretch Effect
      // --------------------------

      const stretch =
        Math.min(speed * 0.45, 0.45);

      animate(stretchX, 1 + stretch, {
        duration: 0.08,
      });

      animate(stretchY, 1 - stretch * 0.45, {
        duration: 0.08,
      });
    };

    const enter = () => {
      setVisible(true);
    };

    const leave = () => {
      setVisible(false);
    };

    const down = () => {
      setClicked(true);

      animate(coreScale, 0.65, {
        duration: 0.08,
      });

      animate(ringScale, 1.55, {
        duration: 0.12,
      });
    };

    const up = () => {
      setClicked(false);

      animate(coreScale, 1, {
        duration: 0.18,
      });

      animate(ringScale, 1, {
        duration: 0.22,
      });
    };

    // --------------------------
    // Magnetic Hover
    // --------------------------

    const hoverElements = document.querySelectorAll(
      "button, a"
    );

    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        setHovering(true);

        animate(ringScale, 2.15, {
          duration: 0.22,
        });
      });

      el.addEventListener("mouseleave", () => {
        setHovering(false);

        animate(ringScale, 1, {
          duration: 0.22,
        });
      });
    });

    window.addEventListener(
      "mousemove",
      updateMouse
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
      window.removeEventListener(
        "mousemove",
        updateMouse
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

      hoverElements.forEach((el) => {
        el.replaceWith(el.cloneNode(true));
      });
    };
  }, []);
  return (
    <>
      {/* Glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          opacity: visible ? 1 : 0,
          scale: ringScale,
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{
          opacity: {
            duration: 0.18,
          },
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl"
      />

      {/* Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          rotate: rotation,
          scaleX: stretchX,
          scaleY: stretchY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.35 : clicked ? 0.9 : 1,
        }}
        transition={{
          opacity: {
            duration: 0.15,
          },
          scale: {
            duration: 0.18,
          },
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
      />

      {/* Core */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          scale: coreScale,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{
          opacity: {
            duration: 0.15,
          },
        }}
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_22px_#00F5FF]"
      />
    </>
  );
}