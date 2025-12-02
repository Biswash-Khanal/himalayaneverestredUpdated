"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedPageProps {
  children: React.ReactNode;
  /**
   * Fade duration in seconds (default 0.6)
   */
  duration?: number;
  /**
   * Delay in seconds before starting (default 0)
   */
  delay?: number;
  className?: string;
}

const AnimatedPage: React.FC<AnimatedPageProps> = ({
  children,
  duration = 0.6,
  delay = 0,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedPage;
