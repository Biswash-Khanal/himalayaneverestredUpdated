"use client";

import React from "react";
import { motion } from "framer-motion";
import { accessibilityContent } from "@/public/assets/accessibilityContent";

const page = () => {
  return (
    <section className="w-dvw min-h-dvh bg-background px-6 my-40 flex justify-center">
      <div className="max-w-3xl">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl font-bold text-theme mb-8 tracking-tight text-center"
        >
          Accessibility Statement
        </motion.h1>

        {/* Sections */}
        <div className="space-y-10">
          {accessibilityContent.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <p className="text-2xl font-semibold text-theme mb-2">
                {section.title}
              </p>

              <p className="text-foreground/80 leading-relaxed">
                {section.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default page;
