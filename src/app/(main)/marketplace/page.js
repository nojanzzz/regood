"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  Eye,
  Heart,
  Star,
  ChevronDown,
  Package,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import {
  sampleProducts,
  categories,
  conditions,
  formatPrice,
  timeAgo,
} from "@/lib/data";

/* ============================================
   Product Card
   ============================================ */
function ProductCard({ product, index }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        href={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="glass-card"
          style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
        >
          {/* Image */}
          <div
            style={{
              position: "relative",
              height: 220,
              background: "var(--color-bg-tertiary)",
              overflow: "hidden",
            }}
          >
            {/* Placeholder gradient */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(135deg, ${
                  product.category === "Electronics"
                    ? "rgba(14, 165, 233, 0.2)"
                    : product.category === "Clothing"
                    ? "rgba(168, 85, 247, 0.2)"
                    : product.category === "Shoes"
                    ? "rgba(239, 68, 68, 0.2)"
                    : "rgba(16, 185, 129, 0.2)"
                } 0%, rgba(0,0,0,0.3) 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Package
                size={48}
                style={{ opacity: 0.3, color: "var(--color-text-muted)" }}
              />
            </div>

            {/* Discount Badge */}
            {discount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: "rgba(239, 68, 68, 0.9)",
                  color: "white",
                  padding: "4px 10px",
                  borderRadius: "var(--radius-full)",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                -{discount}%
              </div>
            )}

            {/* Condition Badge */}
            <div style={{ position: "absolute", top: 12, right: 12 }}>
              <Badge condition={product.condition} />
            </div>

            {/* Hover Actions */}
            <div
              style={{
                position: "absolute",
                bottom: 12,
                right: 12,
                display: "flex",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Heart size={16} color="white" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: "16px 18px 20px" }}>
            <div
              style={{
                fontSize: 12,
                color: "var(--color-text-muted)",
                marginBottom: 6,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {product.category}
            </div>
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 10,
                lineHeight: 1.3,
                color: "var(--color-text-primary)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {product.name}
            </h3>

            {/* Price */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span
                className="gradient-text"
                style={{ fontSize: 20, fontWeight: 800 }}
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span
                  style={{
                    fontSize: 13,
                    color: "var(--color-text-muted)",
                    textDecoration: "line-through",
                  }}
                >
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Seller Info */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 12,
                borderTop: "1px solid var(--color-glass-border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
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
                  {product.seller.name.charAt(0)}
                </div>
                <span
                  style={{
                    fontSize: 13,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {product.seller.name}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12,
                  color: "var(--color-text-muted)",
                }}
              >
                <Eye size={13} />
                {product.views}
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

/* ============================================
   Marketplace Page
   ============================================ */
export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let products = [...sampleProducts];

    // Search
    if (search) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category
    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    // Condition
    if (selectedCondition !== "all") {
      products = products.filter((p) => p.condition === selectedCondition);
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        products.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        products.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        products.sort((a, b) => b.views - a.views);
        break;
      default:
        products.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    }

    return products;
  }, [search, selectedCategory, selectedCondition, sortBy]);

  return (
    <div className="section-padding">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 40 }}
        >
          <h1
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 800,
              marginBottom: 8,
              letterSpacing: "-0.02em",
            }}
          >
            Discover <span className="gradient-text">Unique Finds</span>
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--color-text-muted)",
            }}
          >
            Browse {sampleProducts.length} quality preloved items from verified
            sellers
          </p>
        </motion.div>

        {/* Search & Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 24,
            flexWrap: "wrap",
          }}
        >
          {/* Search */}
          <div
            style={{
              flex: 1,
              minWidth: 280,
              position: "relative",
            }}
          >
            <Search
              size={18}
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-text-muted)",
                pointerEvents: "none",
              }}
            />
            <input
              type="text"
              placeholder="Search items, brands, categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="glass-input"
              style={{
                width: "100%",
                padding: "13px 16px 13px 44px",
                fontSize: 15,
              }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "var(--color-text-muted)",
                  cursor: "pointer",
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 20px",
              borderRadius: "var(--radius-md)",
              fontSize: 14,
            }}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          {/* Sort */}
          <div style={{ position: "relative" }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass-input"
              style={{
                padding: "13px 40px 13px 16px",
                fontSize: 14,
                appearance: "none",
                cursor: "pointer",
                minWidth: 160,
              }}
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
            <ChevronDown
              size={16}
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-text-muted)",
                pointerEvents: "none",
              }}
            />
          </div>
        </motion.div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ overflow: "hidden", marginBottom: 24 }}
            >
              <div
                className="glass-card"
                style={{
                  padding: 24,
                  display: "flex",
                  gap: 32,
                  flexWrap: "wrap",
                }}
              >
                {/* Categories */}
                <div>
                  <h4
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-text-secondary)",
                      marginBottom: 12,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Category
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          padding: "7px 16px",
                          borderRadius: "var(--radius-full)",
                          fontSize: 13,
                          fontWeight: 500,
                          border:
                            cat === selectedCategory
                              ? "1px solid var(--color-primary)"
                              : "1px solid var(--color-glass-border)",
                          background:
                            cat === selectedCategory
                              ? "rgba(16, 185, 129, 0.15)"
                              : "transparent",
                          color:
                            cat === selectedCategory
                              ? "var(--color-primary-light)"
                              : "var(--color-text-secondary)",
                          cursor: "pointer",
                          transition: "all 250ms ease",
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Condition */}
                <div>
                  <h4
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-text-secondary)",
                      marginBottom: 12,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Condition
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {conditions.map((cond) => (
                      <button
                        key={cond.value}
                        onClick={() => setSelectedCondition(cond.value)}
                        style={{
                          padding: "7px 16px",
                          borderRadius: "var(--radius-full)",
                          fontSize: 13,
                          fontWeight: 500,
                          border:
                            cond.value === selectedCondition
                              ? "1px solid var(--color-primary)"
                              : "1px solid var(--color-glass-border)",
                          background:
                            cond.value === selectedCondition
                              ? "rgba(16, 185, 129, 0.15)"
                              : "transparent",
                          color:
                            cond.value === selectedCondition
                              ? "var(--color-primary-light)"
                              : "var(--color-text-secondary)",
                          cursor: "pointer",
                          transition: "all 250ms ease",
                        }}
                      >
                        {cond.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: "center",
              padding: "80px 0",
            }}
          >
            <Package
              size={64}
              style={{
                color: "var(--color-text-muted)",
                marginBottom: 16,
                opacity: 0.3,
              }}
            />
            <h3
              style={{
                fontSize: 20,
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              No Items Found
            </h3>
            <p
              style={{
                color: "var(--color-text-muted)",
                marginBottom: 24,
              }}
            >
              Try adjusting your search or filter criteria
            </p>
            <Button
              variant="secondary"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSelectedCondition("all");
              }}
            >
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
