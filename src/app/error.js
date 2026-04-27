"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Error({ error, reset }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-bg-primary)",
        padding: 20,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: "center",
          maxWidth: 480,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          <AlertTriangle size={28} color="#EF4444" />
        </div>

        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            marginBottom: 12,
          }}
        >
          Something Went Wrong
        </h1>
        <p
          style={{
            fontSize: 15,
            color: "var(--color-text-muted)",
            marginBottom: 32,
            lineHeight: 1.6,
          }}
        >
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Button onClick={() => reset()}>
            <RefreshCw size={16} />
            Try Again
          </Button>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Button variant="secondary">
              <Home size={16} />
              Go Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
