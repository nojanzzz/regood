"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  DollarSign,
  Tag,
  FileText,
  Check,
  Upload,
  Package,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import { categories } from "@/lib/data";

const conditionOptions = [
  {
    value: "new",
    label: "New",
    desc: "Brand new, never used",
    emoji: "✨",
  },
  {
    value: "like_new",
    label: "Like New",
    desc: "Barely used, excellent condition",
    emoji: "🌟",
  },
  {
    value: "good",
    label: "Good",
    desc: "Some signs of use, works perfectly",
    emoji: "👍",
  },
  {
    value: "used",
    label: "Used",
    desc: "Visible wear, fully functional",
    emoji: "🔧",
  },
];

export default function SellPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    condition: "",
  });

  const totalSteps = 3;

  const handleSubmit = () => {
    alert(
      `Item "${form.name}" listed successfully!\n\nThis is a demo. With database integration, your item would be published to the marketplace.`
    );
    setForm({ name: "", description: "", price: "", category: "", condition: "" });
    setStep(1);
  };

  return (
    <div className="section-padding">
      <div
        className="section-container"
        style={{ maxWidth: 680, margin: "0 auto" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Sparkles size={24} color="var(--color-primary)" />
            </div>
            <h1
              style={{
                fontSize: "clamp(28px, 4vw, 36px)",
                fontWeight: 800,
                marginBottom: 8,
                letterSpacing: "-0.02em",
              }}
            >
              List Your <span className="gradient-text">Item</span>
            </h1>
            <p
              style={{ fontSize: 16, color: "var(--color-text-muted)" }}
            >
              Give your preloved items a second chance
            </p>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 40,
            }}
          >
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  background:
                    s <= step
                      ? "var(--gradient-primary)"
                      : "var(--color-glass-border)",
                  transition: "all 300ms ease",
                }}
              />
            ))}
          </div>

          <div className="glass-card" style={{ padding: 32, borderRadius: "var(--radius-xl)" }}>
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Basic Information
                </h2>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-muted)",
                    marginBottom: 28,
                  }}
                >
                  Tell us about your item
                </p>

                <Input
                  label="Item Name"
                  icon={Tag}
                  placeholder="e.g., Nike Air Max 90 — Size 42"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="glass-input"
                    placeholder="Describe the item's condition, features, and any details buyers should know..."
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      fontSize: 15,
                      resize: "vertical",
                      fontFamily: "inherit",
                    }}
                  />
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: 12,
                      color: "var(--color-text-muted)",
                      marginTop: 6,
                    }}
                  >
                    {form.description.length}/500
                  </div>
                </div>

                <Input
                  label="Price (IDR)"
                  icon={DollarSign}
                  type="number"
                  placeholder="250000"
                  required
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                />

                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                  <Button
                    onClick={() => setStep(2)}
                    disabled={!form.name || !form.price}
                  >
                    Next Step
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Category & Condition */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Category & Condition
                </h2>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-muted)",
                    marginBottom: 28,
                  }}
                >
                  Help buyers find your item
                </p>

                {/* Category */}
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
                      gap: 10,
                    }}
                  >
                    {categories.filter((c) => c !== "All").map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setForm({ ...form, category: cat })}
                        style={{
                          padding: "12px 16px",
                          borderRadius: "var(--radius-md)",
                          fontSize: 14,
                          fontWeight: 500,
                          border:
                            form.category === cat
                              ? "1px solid var(--color-primary)"
                              : "1px solid var(--color-glass-border)",
                          background:
                            form.category === cat
                              ? "rgba(16, 185, 129, 0.15)"
                              : "transparent",
                          color:
                            form.category === cat
                              ? "var(--color-primary-light)"
                              : "var(--color-text-secondary)",
                          cursor: "pointer",
                          transition: "all 200ms ease",
                          textAlign: "center",
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Condition */}
                <div className="form-group">
                  <label className="form-label">Condition</label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    }}
                  >
                    {conditionOptions.map((cond) => (
                      <button
                        key={cond.value}
                        onClick={() =>
                          setForm({ ...form, condition: cond.value })
                        }
                        style={{
                          padding: "16px",
                          borderRadius: "var(--radius-md)",
                          border:
                            form.condition === cond.value
                              ? "1px solid var(--color-primary)"
                              : "1px solid var(--color-glass-border)",
                          background:
                            form.condition === cond.value
                              ? "rgba(16, 185, 129, 0.1)"
                              : "transparent",
                          cursor: "pointer",
                          transition: "all 200ms ease",
                          textAlign: "left",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 20,
                            marginBottom: 6,
                          }}
                        >
                          {cond.emoji}
                        </div>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color:
                              form.condition === cond.value
                                ? "var(--color-primary-light)"
                                : "var(--color-text-primary)",
                            marginBottom: 2,
                          }}
                        >
                          {cond.label}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: "var(--color-text-muted)",
                          }}
                        >
                          {cond.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    <ArrowLeft size={16} />
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!form.category || !form.condition}
                  >
                    Next Step
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Review & Publish
                </h2>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-muted)",
                    marginBottom: 28,
                  }}
                >
                  Make sure everything looks good
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {[
                    { label: "Item Name", value: form.name },
                    {
                      label: "Price",
                      value: form.price
                        ? `Rp ${parseInt(form.price).toLocaleString("id-ID")}`
                        : "—",
                    },
                    { label: "Category", value: form.category || "—" },
                    {
                      label: "Condition",
                      value:
                        conditionOptions.find((c) => c.value === form.condition)
                          ?.label || "—",
                    },
                    {
                      label: "Description",
                      value: form.description || "No description provided",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "12px 0",
                        borderBottom: "1px solid var(--color-glass-border)",
                        gap: 16,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 14,
                          color: "var(--color-text-muted)",
                          flexShrink: 0,
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          textAlign: "right",
                          wordBreak: "break-word",
                        }}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 32,
                  }}
                >
                  <Button variant="ghost" onClick={() => setStep(2)}>
                    <ArrowLeft size={16} />
                    Back
                  </Button>
                  <Button onClick={handleSubmit}>
                    <Check size={16} />
                    Publish Listing
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
