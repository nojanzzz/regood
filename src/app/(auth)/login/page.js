"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Recycle, ArrowRight, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/context/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const justRegistered = searchParams.get("registered") === "true";
  const callbackUrl = searchParams.get("callbackUrl") || "/marketplace";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);
      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      setError(err.message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          textDecoration: "none",
          marginBottom: 40,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "var(--radius-md)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Recycle size={24} color="white" />
        </div>
        <span
          className="gradient-text"
          style={{ fontSize: 28, fontWeight: 800 }}
        >
          ReGoods
        </span>
      </Link>

      {/* Card */}
      <div
        className="glass-card"
        style={{ padding: "36px 32px", borderRadius: "var(--radius-xl)" }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            Welcome Back
          </h1>
          <p
            style={{
              fontSize: 15,
              color: "var(--color-text-muted)",
            }}
          >
            Sign in to your account to continue
          </p>
        </div>

        {/* Registration success */}
        {justRegistered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: "12px 16px",
              borderRadius: "var(--radius-md)",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
              color: "var(--color-primary-light)",
              fontSize: 14,
              marginBottom: 24,
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <CheckCircle size={16} />
            Account created! Please sign in.
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: "12px 16px",
              borderRadius: "var(--radius-md)",
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              color: "#EF4444",
              fontSize: 14,
              marginBottom: 24,
              textAlign: "center",
            }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <Input
            label="Password"
            type="password"
            icon={Lock}
            placeholder="Enter your password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <div style={{ marginTop: 8 }}>
            <Button
              type="submit"
              loading={loading}
              style={{ width: "100%", justifyContent: "center" }}
            >
              Sign In
              <ArrowRight size={18} />
            </Button>
          </div>
        </form>

        {/* Demo hint */}
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            background: "rgba(245, 158, 11, 0.08)",
            border: "1px solid rgba(245, 158, 11, 0.15)",
            fontSize: 13,
            color: "var(--color-text-muted)",
          }}
        >
          <strong style={{ color: "var(--color-accent)" }}>Demo:</strong>{" "}
          demo@regoods.com / Demo1234
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: 14,
            color: "var(--color-text-muted)",
          }}
        >
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            style={{
              color: "var(--color-primary-light)",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Create account
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
