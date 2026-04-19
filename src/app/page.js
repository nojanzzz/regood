"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Leaf,
  TrendingUp,
  Search,
  Tag,
  Users,
  Package,
  Star,
  Heart,
  Recycle,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

/* ============================================
   Particle Background
   ============================================ */
function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 185, 129, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ============================================
   Hero Section
   ============================================ */
function HeroSection() {
  const words = ["Preloved", "Pre-owned", "Secondhand", "Vintage"];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--color-bg-primary)",
      }}
    >
      <ParticleField />

      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "120%",
          height: "80%",
          background:
            "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.08) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          border: "1px solid rgba(16, 185, 129, 0.06)",
          borderRadius: "50%",
          animation: "spin-slow 60s linear infinite",
        }}
      />

      <div
        className="section-container"
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          paddingTop: 120,
          paddingBottom: 80,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 20px",
            borderRadius: "var(--radius-full)",
            background: "rgba(16, 185, 129, 0.1)",
            border: "1px solid rgba(16, 185, 129, 0.2)",
            fontSize: 14,
            color: "var(--color-primary-light)",
            marginBottom: 32,
          }}
        >
          <Sparkles size={16} />
          The Sustainable Marketplace
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: 24,
            maxWidth: 800,
            margin: "0 auto 24px",
          }}
        >
          Buy & Sell Quality
          <br />
          <span style={{ position: "relative", display: "inline-block" }}>
            <motion.span
              key={currentWord}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="gradient-text"
            >
              {words[currentWord]}
            </motion.span>
          </span>{" "}
          Goods
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "var(--color-text-secondary)",
            maxWidth: 560,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}
        >
          Give your unused items a second life. Join thousands of conscious
          shoppers building a more sustainable future, one item at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <Link href="/marketplace" style={{ textDecoration: "none" }}>
            <Button>
              Explore Marketplace
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/register" style={{ textDecoration: "none" }}>
            <Button variant="secondary">Start Selling</Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 48,
            marginTop: 64,
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "10K+", label: "Active Users" },
            { value: "50K+", label: "Items Listed" },
            { value: "98%", label: "Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                className="gradient-text"
                style={{ fontSize: 32, fontWeight: 800 }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--color-text-muted)",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          color: "var(--color-text-muted)",
          fontSize: 12,
          letterSpacing: "0.1em",
        }}
      >
        <span>SCROLL</span>
        <div
          style={{
            width: 1,
            height: 30,
            background:
              "linear-gradient(180deg, var(--color-primary), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

/* ============================================
   Features Section
   ============================================ */
function FeaturesSection() {
  const features = [
    {
      icon: Tag,
      title: "List in Minutes",
      description:
        "Snap a photo, set your price, and your item is live. Our streamlined listing process takes less than 2 minutes.",
      color: "#10B981",
    },
    {
      icon: ShieldCheck,
      title: "Secure Transactions",
      description:
        "Every transaction is protected with our escrow system. Buyers and sellers are both safeguarded at every step.",
      color: "#0EA5E9",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Impact",
      description:
        "Every item resold reduces waste and carbon footprint. Track your personal environmental impact on your dashboard.",
      color: "#F59E0B",
    },
    {
      icon: Users,
      title: "Trusted Community",
      description:
        "Our verified seller program and rating system ensures you're always dealing with reliable people.",
      color: "#8B5CF6",
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description:
        "Our intelligent search helps you find exactly what you're looking for with advanced filters and categories.",
      color: "#EC4899",
    },
    {
      icon: TrendingUp,
      title: "Fair Pricing",
      description:
        "Get suggested prices based on market data so you always know you're getting — or offering — a fair deal.",
      color: "#EF4444",
    },
  ];

  return (
    <section
      className="section-padding"
      style={{
        background: "var(--color-bg-secondary)",
        position: "relative",
      }}
    >
      <div className="bg-dots" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />
      <div className="section-container" style={{ position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-primary)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            Why ReGoods
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Everything You Need to
            <br />
            <span className="gradient-text">Buy & Sell Smarter</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: 24,
          }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "var(--radius-md)",
                    background: `${f.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    border: `1px solid ${f.color}30`,
                  }}
                >
                  <f.icon size={24} color={f.color} />
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    marginBottom: 10,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-muted)",
                    lineHeight: 1.7,
                  }}
                >
                  {f.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   How It Works Section
   ============================================ */
function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Create Account",
      desc: "Sign up in seconds with your email. Join our growing community of conscious buyers and sellers.",
      icon: Users,
    },
    {
      num: "02",
      title: "List or Browse",
      desc: "Upload photos and details of items you want to sell, or browse thousands of curated listings.",
      icon: Package,
    },
    {
      num: "03",
      title: "Connect & Transact",
      desc: "Chat directly with buyers or sellers. Complete secure transactions with our protected payment system.",
      icon: Heart,
    },
    {
      num: "04",
      title: "Rate & Repeat",
      desc: "Leave honest reviews to build trust. Keep the cycle going — your trash is someone else's treasure.",
      icon: Star,
    },
  ];

  return (
    <section className="section-padding" style={{ position: "relative" }}>
      <div className="bg-radial-glow" style={{ position: "absolute", inset: 0 }} />
      <div className="section-container" style={{ position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-primary)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            How It Works
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Simple Steps to
            <br />
            <span className="gradient-text">Get Started</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              style={{ textAlign: "center", position: "relative" }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.1)",
                  border: "2px solid rgba(16, 185, 129, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  position: "relative",
                }}
              >
                <step.icon size={28} color="var(--color-primary-light)" />
                <span
                  style={{
                    position: "absolute",
                    top: -8,
                    right: -8,
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "var(--gradient-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  {step.num}
                </span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.7,
                  maxWidth: 260,
                  margin: "0 auto",
                }}
              >
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CTA Section
   ============================================ */
function CTASection() {
  return (
    <section
      style={{
        position: "relative",
        padding: "100px 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, rgba(14, 165, 233, 0.04) 100%)",
        }}
      />
      <div className="section-container" style={{ position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            maxWidth: 650,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <Recycle size={28} color="var(--color-primary)" />
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: 16,
              letterSpacing: "-0.02em",
            }}
          >
            Ready to Make a{" "}
            <span className="gradient-text">Difference</span>?
          </h2>
          <p
            style={{
              fontSize: 17,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              marginBottom: 36,
            }}
          >
            Join the ReGoods community today. Whether you&apos;re looking to
            declutter or discover unique finds, we&apos;ve got you covered.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <Link href="/register" style={{ textDecoration: "none" }}>
              <Button>
                Create Free Account
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/marketplace" style={{ textDecoration: "none" }}>
              <Button variant="secondary">Browse Items</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   Main Landing Page
   ============================================ */
export default function HomePage() {
  return (
    <>
      <Navbar user={null} />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
