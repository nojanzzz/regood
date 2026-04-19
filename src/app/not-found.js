"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-bg-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Effects */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          padding: "40px 20px",
        }}
      >
        {/* 404 Number */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="gradient-text"
          style={{
            fontSize: "clamp(100px, 20vw, 180px)",
            fontWeight: 900,
            lineHeight: 1,
            marginBottom: 16,
            letterSpacing: "-0.05em",
          }}
        >
          404
        </motion.div>

        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "var(--color-text-muted)",
            maxWidth: 420,
            margin: "0 auto 36px",
            lineHeight: 1.6,
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <Button>
              <Home size={16} />
              Go Home
            </Button>
          </Link>
          <Link href="/marketplace" style={{ textDecoration: "none" }}>
            <Button variant="secondary">
              <Search size={16} />
              Browse Marketplace
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
