"use client";

import { motion } from "framer-motion";
import { Recycle } from "lucide-react";

export default function Loading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-bg-primary)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          style={{
            width: 56,
            height: 56,
            borderRadius: "var(--radius-md)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Recycle size={28} color="white" />
        </motion.div>
        <div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "var(--color-text-primary)",
              marginBottom: 4,
              textAlign: "center",
            }}
          >
            Loading...
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--color-text-muted)",
              textAlign: "center",
            }}
          >
            Preparing your experience
          </div>
        </div>
      </motion.div>
    </div>
  );
}
