"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import IDCard from "@/components/ui/IDCard";

const CardStageContext = createContext(null);

export function useCardStage() {
  return useContext(CardStageContext);
}

function FloatingIDCard({ metrics }) {
  const { scrollY } = useScroll();
  const [skipEntrance] = useState(
    () => typeof window !== "undefined" && window.scrollY > 80
  );

  const startX = metrics.start.left;
  const startY = metrics.start.top;
  const endX = metrics.end.left + (metrics.end.width - metrics.start.width) / 2;
  const endY = metrics.end.top + (metrics.end.height - metrics.start.height) / 2;
  const endScale = metrics.end.width / metrics.start.width;
  const endScroll = metrics.endScrollY;
  const midScroll = 150 + (endScroll - 150) * 0.5;

  const x = useTransform(scrollY, [0, 60, 150, endScroll], [startX, startX, startX, endX]);
  const y = useTransform(
    scrollY,
    [0, 60, 110, 150, endScroll],
    [startY, startY, startY + 22, startY + 16, endY]
  );
  const scale = useTransform(scrollY, [0, 150, endScroll], [1, 1, endScale]);
  const rotate = useTransform(
    scrollY,
    [0, 60, 150, midScroll, endScroll],
    [0, 0, -2, -5, 0]
  );

  return (
    <div className="hidden lg:block pointer-events-none absolute inset-0 z-20">
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: metrics.start.width,
          height: metrics.start.height,
          x,
          y,
          scale,
          rotate,
          transformOrigin: "center center",
        }}
        className="pointer-events-auto will-change-transform"
      >
        <motion.div
          initial={skipEntrance ? false : { y: -200, rotateZ: 22, opacity: 0 }}
          animate={{ y: 0, rotateZ: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 10,
            mass: 1.4,
            delay: skipEntrance ? 0 : 1.5,
          }}
          style={{ transformOrigin: "top center" }}
          className="w-full h-full"
        >
          <IDCard className="w-full h-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function HeroAboutCardStage({ children }) {
  const containerRef = useRef(null);
  const startSlotElRef = useRef(null);
  const endSlotElRef = useRef(null);
  const [metrics, setMetrics] = useState(null);

  const measure = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) {
      setMetrics((prev) => (prev === null ? prev : null));
      return;
    }

    const containerEl = containerRef.current;
    const startEl = startSlotElRef.current;
    const endEl = endSlotElRef.current;
    if (!containerEl || !startEl || !endEl) return;

    const cRect = containerEl.getBoundingClientRect();
    const sRect = startEl.getBoundingClientRect();
    const eRect = endEl.getBoundingClientRect();

    if (sRect.width === 0 || eRect.width === 0) return;

    const start = {
      left: sRect.left - cRect.left,
      top: sRect.top - cRect.top,
      width: sRect.width,
      height: sRect.height,
    };

    const end = {
      left: eRect.left - cRect.left,
      top: eRect.top - cRect.top,
      width: eRect.width,
      height: eRect.height,
    };

    const containerDocTop = cRect.top + window.scrollY;
    const endCenterDocY = containerDocTop + end.top + end.height / 2;
    const endScrollY = Math.max(220, Math.round(endCenterDocY - window.innerHeight / 2));

    setMetrics((prev) => {
      if (
        prev &&
        Math.abs(prev.start.left - start.left) < 0.5 &&
        Math.abs(prev.start.top - start.top) < 0.5 &&
        Math.abs(prev.start.width - start.width) < 0.5 &&
        Math.abs(prev.start.height - start.height) < 0.5 &&
        Math.abs(prev.end.left - end.left) < 0.5 &&
        Math.abs(prev.end.top - end.top) < 0.5 &&
        Math.abs(prev.end.width - end.width) < 0.5 &&
        Math.abs(prev.end.height - end.height) < 0.5 &&
        prev.endScrollY === endScrollY
      ) {
        return prev;
      }
      return { start, end, endScrollY };
    });
  }, []);

  const registerStartSlot = useCallback(
    (node) => {
      startSlotElRef.current = node;
      if (node) {
        requestAnimationFrame(measure);
      }
    },
    [measure]
  );

  const registerEndSlot = useCallback(
    (node) => {
      endSlotElRef.current = node;
      if (node) {
        requestAnimationFrame(measure);
      }
    },
    [measure]
  );

  useEffect(() => {
    let cancelled = false;
    const runMeasure = () => {
      if (!cancelled) measure();
    };

    const rafId = requestAnimationFrame(runMeasure);

    const ro = new ResizeObserver(runMeasure);
    if (containerRef.current) ro.observe(containerRef.current);
    if (startSlotElRef.current) ro.observe(startSlotElRef.current);
    if (endSlotElRef.current) ro.observe(endSlotElRef.current);
    if (document.body) ro.observe(document.body);

    window.addEventListener("resize", runMeasure);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runMeasure);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", runMeasure);
    };
  }, [measure]);

  const contextValue = useMemo(
    () => ({ registerStartSlot, registerEndSlot }),
    [registerStartSlot, registerEndSlot]
  );

  return (
    <CardStageContext.Provider value={contextValue}>
      <div ref={containerRef} className="relative">
        {children}
        {metrics ? <FloatingIDCard metrics={metrics} /> : null}
      </div>
    </CardStageContext.Provider>
  );
}
