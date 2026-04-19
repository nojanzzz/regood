"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Package,
  Star,
  Settings,
  LogOut,
  Edit3,
  ShoppingBag,
  TrendingUp,
  Calendar,
  Shield,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { sampleProducts, formatPrice } from "@/lib/data";

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("regoods_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Demo user for display
  const displayUser = user || {
    name: "Demo User",
    email: "demo@regoods.com",
    createdAt: "2026-01-15",
  };

  const userProducts = sampleProducts.slice(0, 3);

  const stats = [
    { label: "Items Listed", value: "12", icon: Package },
    { label: "Items Sold", value: "8", icon: ShoppingBag },
    { label: "Avg Rating", value: "4.8", icon: Star },
    { label: "Member Since", value: "Jan 2026", icon: Calendar },
  ];

  return (
    <div className="section-padding">
      <div className="section-container" style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 40,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: "var(--gradient-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 800,
                color: "white",
                border: "3px solid rgba(16, 185, 129, 0.3)",
              }}
            >
              {displayUser.name.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 4,
                }}
              >
                <h1
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {displayUser.name}
                </h1>
                <Shield size={20} color="var(--color-primary)" />
              </div>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--color-text-muted)",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Mail size={14} />
                {displayUser.email}
              </p>
            </div>
            <Button variant="secondary" style={{ flexShrink: 0 }}>
              <Edit3 size={16} />
              Edit Profile
            </Button>
          </div>

          {/* Stats Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
              marginBottom: 40,
            }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover={false}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "var(--radius-md)",
                        background: "rgba(16, 185, 129, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <stat.icon size={20} color="var(--color-primary)" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--color-text-muted)",
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* My Listings */}
          <div style={{ marginBottom: 40 }}>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 700,
                marginBottom: 20,
              }}
            >
              My Listings
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {userProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 16,
                        }}
                      >
                        <div
                          style={{
                            width: 56,
                            height: 56,
                            borderRadius: "var(--radius-md)",
                            background: "rgba(16, 185, 129, 0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Package
                            size={24}
                            color="var(--color-primary)"
                            style={{ opacity: 0.5 }}
                          />
                        </div>
                        <div>
                          <h4
                            style={{
                              fontSize: 15,
                              fontWeight: 600,
                              marginBottom: 4,
                            }}
                          >
                            {product.name}
                          </h4>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <span
                              className="gradient-text"
                              style={{ fontWeight: 700, fontSize: 14 }}
                            >
                              {formatPrice(product.price)}
                            </span>
                            <Badge condition={product.condition} />
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <Button
                          variant="ghost"
                          style={{ padding: "6px 14px", fontSize: 13 }}
                        >
                          <Edit3 size={14} />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <Card hover={false}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
              Account Settings
            </h3>
            <div
              style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
            >
              <Button variant="secondary">
                <Settings size={16} />
                Settings
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  localStorage.removeItem("regoods_token");
                  localStorage.removeItem("regoods_user");
                  window.location.href = "/";
                }}
              >
                <LogOut size={16} />
                Sign Out
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
