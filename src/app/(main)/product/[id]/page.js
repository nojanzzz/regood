"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  MessageCircle,
  ShieldCheck,
  Eye,
  Clock,
  Package,
  User,
  MapPin,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { sampleProducts, formatPrice, timeAgo } from "@/lib/data";

export default function ProductDetailPage({ params }) {
  const { id } = use(params);
  const product = sampleProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div
        className="section-container section-padding"
        style={{ textAlign: "center" }}
      >
        <Package
          size={64}
          style={{ color: "var(--color-text-muted)", marginBottom: 16, opacity: 0.3 }}
        />
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          Product Not Found
        </h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 24 }}>
          This item may have been sold or removed.
        </p>
        <Link href="/marketplace" style={{ textDecoration: "none" }}>
          <Button variant="secondary">
            <ArrowLeft size={16} />
            Back to Marketplace
          </Button>
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const relatedProducts = sampleProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="section-padding">
      <div className="section-container">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ marginBottom: 32 }}
        >
          <Link
            href="/marketplace"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "var(--color-text-muted)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 250ms ease",
            }}
          >
            <ArrowLeft size={18} />
            Back to Marketplace
          </Link>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
          }}
          className="product-detail-grid"
        >
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div
              className="glass-card"
              style={{
                padding: 0,
                overflow: "hidden",
                aspectRatio: "4/3",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(14, 165, 233, 0.1))`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Package
                  size={80}
                  style={{ opacity: 0.2, color: "var(--color-text-muted)" }}
                />
              </div>

              {/* Actions */}
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  display: "flex",
                  gap: 8,
                }}
              >
                <button
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(8px)",
                    border: "none",
                    color: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Heart size={18} />
                </button>
                <button
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(8px)",
                    border: "none",
                    color: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Share2 size={18} />
                </button>
              </div>

              {/* Discount */}
              {discount > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    background: "rgba(239, 68, 68, 0.9)",
                    color: "white",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  -{discount}% OFF
                </div>
              )}
            </div>
          </motion.div>

          {/* Right — Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div
              style={{
                display: "flex",
                gap: 8,
                marginBottom: 12,
                alignItems: "center",
              }}
            >
              <Badge condition={product.condition} />
              <span
                style={{
                  fontSize: 12,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {product.category}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(24px, 3vw, 36px)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: 16,
                letterSpacing: "-0.02em",
              }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <span
                className="gradient-text"
                style={{ fontSize: 32, fontWeight: 800 }}
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span
                  style={{
                    fontSize: 16,
                    color: "var(--color-text-muted)",
                    textDecoration: "line-through",
                  }}
                >
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Meta Info */}
            <div
              style={{
                display: "flex",
                gap: 20,
                marginBottom: 24,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  color: "var(--color-text-muted)",
                }}
              >
                <Eye size={14} /> {product.views} views
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  color: "var(--color-text-muted)",
                }}
              >
                <Clock size={14} /> Listed {timeAgo(product.createdAt)}
              </span>
            </div>

            {/* Description */}
            <div
              style={{
                padding: "20px 0",
                borderTop: "1px solid var(--color-glass-border)",
                borderBottom: "1px solid var(--color-glass-border)",
                marginBottom: 24,
              }}
            >
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                  marginBottom: 10,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Description
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {product.description}
              </p>
            </div>

            {/* Seller Card */}
            <Card hover={false} className="mb-6" style={{ marginBottom: 24 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "var(--gradient-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {product.seller.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 15,
                        marginBottom: 2,
                      }}
                    >
                      {product.seller.name}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 13,
                        color: "var(--color-text-muted)",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 3,
                        }}
                      >
                        <Star size={13} color="#F59E0B" fill="#F59E0B" />
                        {product.seller.rating}
                      </span>
                      <span>•</span>
                      <span>{product.seller.totalSales} sales</span>
                    </div>
                  </div>
                </div>
                <ShieldCheck size={20} color="var(--color-primary)" />
              </div>
            </Card>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: 12 }}>
              <Button style={{ flex: 1, justifyContent: "center" }}>
                <MessageCircle size={18} />
                Contact Seller
              </Button>
              <Button variant="secondary">
                <Heart size={18} />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginTop: 80 }}
          >
            <h2
              style={{
                fontSize: 24,
                fontWeight: 700,
                marginBottom: 24,
              }}
            >
              Similar Items
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 24,
              }}
            >
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Card>
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: "var(--radius-md)",
                          background: "rgba(16, 185, 129, 0.1)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Package
                          size={28}
                          style={{
                            color: "var(--color-primary)",
                            opacity: 0.5,
                          }}
                        />
                      </div>
                      <div>
                        <h3
                          style={{
                            fontSize: 15,
                            fontWeight: 600,
                            marginBottom: 4,
                            lineHeight: 1.3,
                          }}
                        >
                          {p.name}
                        </h3>
                        <span
                          className="gradient-text"
                          style={{ fontSize: 16, fontWeight: 700 }}
                        >
                          {formatPrice(p.price)}
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .product-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </div>
  );
}
