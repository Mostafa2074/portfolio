"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const RobotScene = dynamic(() => import("./RobotScene"), { ssr: false });

export default function RobotHead() {
  const reduce = useReducedMotion();
  const hiRef = useRef(-1e9);
  const timer = useRef<number | null>(null);
  const [hi, setHi] = useState(false);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const sayHi = () => {
    hiRef.current = performance.now();
    setHi(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHi(false), 2800);
  };

  return (
    <div className="robot">
      <AnimatePresence>
        {hi && (
          <motion.div
            className="bubble"
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
          >
            Hi! Open a project below to see how it works.
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" className="robot-btn" onClick={sayHi} aria-label="Say hi to the robot">
        <RobotScene reduce={!!reduce} hiRef={hiRef} />
      </button>
    </div>
  );
}
