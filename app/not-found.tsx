"use client"
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <section className="w-dvw h-dvh bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-md"
      >
        {/* Big 404 Text */}
        <h1 className="text-8xl font-bold text-theme tracking-tighter mb-4">
          404
        </h1>

        {/* Message */}
        <p className="text-foreground/80 text-lg mb-8">
          The page you’re looking for doesn’t exist or might have been moved.
        </p>

        {/* Return Home Button */}
        <Link
          href="/"
          className="
            inline-block px-6 py-3 rounded-xl 
            bg-theme text-background font-medium 
            hover:bg-theme/90 transition-colors shadow-sm
          "
        >
          Go Back Home
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
