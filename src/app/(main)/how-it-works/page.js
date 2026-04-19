"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Users,
  Camera,
  MessageCircle,
  Star,
  ShieldCheck,
  CreditCard,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const steps = [
  {
    num: "01",
    icon: Users,
    title: "Create Your Account",
    description:
      "Sign up for free in under 30 seconds. All you need is an email and password. Verify your email to unlock all features and build trust with other users.",
    color: "#10B981",
  },
  {
    num: "02",
    icon: Camera,
    title: "List Your Items",
    description:
      "Take clear photos of your item, write a detailed description, set your price, and choose the condition. Our AI-assisted pricing will help you set a fair and competitive price.",
    color: "#0EA5E9",
  },
  {
    num: "03",
    icon: MessageCircle,
    title: "Connect with Buyers",
    description:
      "Interested buyers will reach out through our secure messaging system. Negotiate, answer questions, and arrange the sale — all within the platform.",
    color: "#8B5CF6",
  },
  {
    num: "04",
    icon: CreditCard,
    title: "Complete the Transaction",
    description:
      "Once both parties agree, complete the transaction securely. Our escrow system holds the payment until the buyer confirms receipt of the item.",
    color: "#F59E0B",
  },
  {
    num: "05",
    icon: Star,
    title: "Leave a Review",
    description:
      "After the transaction, both buyer and seller can leave ratings and reviews. This builds trust and helps the community identify reliable members.",
    color: "#EC4899",
  },
];

const faqs = [
  {
    question: "Is it free to list items on ReGoods?",
    answer:
      "Yes! Listing items is completely free. We only charge a small commission (5%) when your item sells successfully. This covers platform maintenance, security, and customer support.",
  },
  {
    question: "How does the escrow payment system work?",
    answer:
      "When a buyer purchases an item, the payment is held securely by our escrow system. The seller ships the item, and once the buyer confirms they've received it in the described condition, the payment is released to the seller. This protects both parties.",
  },
  {
    question: "What if I receive a damaged or misrepresented item?",
    answer:
      "Buyers have 48 hours after receiving an item to report any issues. If the item doesn't match the description, we'll mediate the dispute and can issue a full refund. Sellers who misrepresent items face account restrictions.",
  },
  {
    question: "How do I become a verified seller?",
    answer:
      "After completing 5 successful transactions with positive reviews, you'll automatically earn the 'Verified Seller' badge. This badge signals to buyers that you're a trustworthy member of the community.",
  },
  {
    question: "What categories of items can I sell?",
    answer:
      "You can sell a wide range of pre-owned items including electronics, clothing, shoes, bags, accessories, books, furniture, sports equipment, and more. Prohibited items include perishables, hazardous materials, and counterfeit goods.",
  },
  {
    question: "Can I sell items internationally?",
    answer:
      "Currently, ReGoods operates within Indonesia. We're actively working on expanding to Southeast Asian markets. Stay tuned for international shipping options!",
  },
];

function FAQItem({ faq, isOpen, toggle }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: 0,
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={toggle}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 24px",
          gap: 16,
        }}
      >
        <h3
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: isOpen
              ? "var(--color-primary-light)"
              : "var(--color-text-primary)",
            transition: "color 250ms ease",
          }}
        >
          {faq.question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ flexShrink: 0 }}
        >
          <ChevronDown
            size={18}
            color={
              isOpen ? "var(--color-primary)" : "var(--color-text-muted)"
            }
          />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "0 24px 20px",
                fontSize: 14,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HowItWorksPage() {
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="section-padding">
      <div className="section-container">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: "center",
            maxWidth: 680,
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
            How It Works
          </span>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 20,
              letterSpacing: "-0.03em",
            }}
          >
            Selling Made{" "}
            <span className="gradient-text">Effortless</span>
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
            }}
          >
            From listing your first item to completing a sale, we&apos;ve
            designed every step to be simple, secure, and transparent.
          </p>
        </motion.div>

        {/* Steps */}
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto 100px",
            position: "relative",
          }}
        >
          {/* Connecting Line */}
          <div
            style={{
              position: "absolute",
              left: 28,
              top: 40,
              bottom: 40,
              width: 2,
              background:
                "linear-gradient(180deg, var(--color-primary), rgba(16, 185, 129, 0.1))",
            }}
            className="hidden-on-mobile"
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: "flex",
                  gap: 24,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: `${step.color}15`,
                    border: `2px solid ${step.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <step.icon size={24} color={step.color} />
                </div>
                <div style={{ paddingTop: 4 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: step.color,
                      letterSpacing: "0.1em",
                      marginBottom: 6,
                    }}
                  >
                    STEP {step.num}
                  </div>
                  <h3
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--color-text-muted)",
                      lineHeight: 1.7,
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust & Safety */}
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
              "linear-gradient(135deg, rgba(16, 185, 129, 0.06), rgba(14, 165, 233, 0.03))",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <ShieldCheck
            size={36}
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
            Your Safety is Our Priority
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              maxWidth: 580,
              margin: "0 auto",
            }}
          >
            Every transaction on ReGoods is protected by our secure escrow
            system, verified user profiles, and dedicated support team.
            Shop with confidence.
          </p>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: 700, margin: "0 auto 60px" }}
        >
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openFAQ === i}
                toggle={() => setOpenFAQ(openFAQ === i ? null : i)}
              />
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: 28,
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            Ready to Get Started?
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--color-text-muted)",
              marginBottom: 24,
            }}
          >
            Join thousands of users already buying and selling on ReGoods.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <Link href="/register" style={{ textDecoration: "none" }}>
              <Button>
                Create Account
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/marketplace" style={{ textDecoration: "none" }}>
              <Button variant="secondary">Browse Marketplace</Button>
            </Link>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .hidden-on-mobile {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
