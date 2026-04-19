"use client";

import { motion } from "framer-motion";
import {
  Recycle,
  Heart,
  Globe,
  Users,
  Leaf,
  TrendingUp,
  Target,
  Zap,
} from "lucide-react";
import Card from "@/components/ui/Card";

export default function AboutPage() {
  const values = [
    {
      icon: Recycle,
      title: "Circular Economy",
      description:
        "We believe every item deserves multiple lives. By facilitating the resale of pre-owned goods, we reduce waste and promote resource efficiency.",
      color: "#10B981",
    },
    {
      icon: Heart,
      title: "Community First",
      description:
        "ReGoods is more than a platform — it's a community of conscious consumers who value sustainability and smart shopping.",
      color: "#EC4899",
    },
    {
      icon: Globe,
      title: "Environmental Impact",
      description:
        "Every item sold on ReGoods prevents manufacturing waste, reduces carbon emissions, and contributes to a healthier planet.",
      color: "#0EA5E9",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "We use cutting-edge technology to create the most seamless buying and selling experience for pre-owned goods.",
      color: "#F59E0B",
    },
  ];

  const impacts = [
    { value: "2.5M+", label: "Items Saved from Landfill", icon: Recycle },
    { value: "500K+", label: "CO₂ Tons Prevented", icon: Leaf },
    { value: "1M+", label: "Happy Community Members", icon: Users },
    { value: "98%", label: "Customer Satisfaction", icon: TrendingUp },
  ];

  return (
    <div className="section-padding">
      <div className="section-container">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: "center",
            maxWidth: 720,
            margin: "0 auto 80px",
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-primary)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 16,
            }}
          >
            About ReGoods
          </span>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 20,
              letterSpacing: "-0.03em",
            }}
          >
            Building a More{" "}
            <span className="gradient-text">Sustainable</span> Future
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
            }}
          >
            ReGoods is a premium marketplace platform dedicated to giving
            pre-owned goods a second life. We connect conscious buyers and
            sellers who believe that the best way to reduce waste is to keep
            great products in circulation.
          </p>
        </motion.div>

        {/* Mission Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{
            padding: "40px 48px",
            textAlign: "center",
            marginBottom: 80,
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(14, 165, 233, 0.04))",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <Target
            size={32}
            color="var(--color-primary)"
            style={{ marginBottom: 16 }}
          />
          <h2
            style={{
              fontSize: 24,
              fontWeight: 700,
              marginBottom: 12,
            }}
          >
            Our Mission
          </h2>
          <p
            style={{
              fontSize: 17,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            To create the world's most trusted and user-friendly platform for
            pre-owned goods, making sustainable shopping the new standard while
            empowering individuals to declutter responsibly.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Our <span className="gradient-text">Values</span>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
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
                      background: `${v.color}15`,
                      border: `1px solid ${v.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 16,
                    }}
                  >
                    <v.icon size={24} color={v.color} />
                  </div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--color-text-muted)",
                      lineHeight: 1.7,
                    }}
                  >
                    {v.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Our <span className="gradient-text">Impact</span>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 24,
            }}
          >
            {impacts.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover={false} className="text-center">
                  <div style={{ textAlign: "center" }}>
                    <stat.icon
                      size={28}
                      color="var(--color-primary)"
                      style={{ marginBottom: 12, margin: "0 auto 12px" }}
                    />
                    <div
                      className="gradient-text"
                      style={{
                        fontSize: 36,
                        fontWeight: 800,
                        marginBottom: 4,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
