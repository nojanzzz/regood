"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ShoppingBag,
  Package,
  User,
  LogIn,
  LogOut,
  Plus,
  Recycle,
} from "lucide-react";
import { useAuth } from "@/context/AuthProvider";

const navLinks = [
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { href: "/how-it-works", label: "How It Works", icon: Package },
  { href: "/about", label: "About", icon: Recycle },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="glass-nav"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "var(--nav-height)",
          transition: "all 300ms ease",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(16, 185, 129, 0.1)"
            : "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          className="section-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-md)",
                background: "var(--gradient-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Recycle size={22} color="white" />
            </div>
            <span
              className="gradient-text"
              style={{
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              ReGoods
            </span>
          </Link>

          {/* Desktop Nav */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    position: "relative",
                    padding: "8px 18px",
                    borderRadius: "var(--radius-full)",
                    fontSize: 14,
                    fontWeight: 500,
                    color: isActive
                      ? "var(--color-primary-light)"
                      : "var(--color-text-secondary)",
                    textDecoration: "none",
                    transition: "all 250ms ease",
                    background: isActive
                      ? "rgba(16, 185, 129, 0.1)"
                      : "transparent",
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      style={{
                        position: "absolute",
                        bottom: -1,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 20,
                        height: 2,
                        borderRadius: 1,
                        background: "var(--gradient-primary)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
            className="hidden-mobile"
          >
            {user ? (
              <>
                <Link
                  href="/sell"
                  className="btn-primary"
                  style={{
                    padding: "9px 20px",
                    fontSize: 14,
                    textDecoration: "none",
                  }}
                >
                  <Plus size={16} />
                  Sell Item
                </Link>
                <Link
                  href="/profile"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-full)",
                    background: "var(--gradient-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                    border: "2px solid rgba(16, 185, 129, 0.3)",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "white",
                  }}
                  title={user.name}
                >
                  {user.name?.charAt(0).toUpperCase() || <User size={18} />}
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-ghost"
                  style={{
                    textDecoration: "none",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <LogIn size={16} />
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="btn-primary"
                  style={{
                    padding: "9px 20px",
                    fontSize: 14,
                    textDecoration: "none",
                  }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="show-mobile"
            style={{
              background: "none",
              border: "none",
              color: "var(--color-text-primary)",
              cursor: "pointer",
              padding: 8,
              display: "none",
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(320px, 85vw)",
              zIndex: 60,
              background: "rgba(10, 14, 26, 0.98)",
              backdropFilter: "blur(20px)",
              padding: "100px 24px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              borderLeft: "1px solid var(--color-glass-border)",
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              style={{
                position: "absolute",
                top: 24,
                right: 24,
                background: "none",
                border: "none",
                color: "var(--color-text-primary)",
                cursor: "pointer",
              }}
            >
              <X size={24} />
            </button>

            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 16px",
                      borderRadius: "var(--radius-md)",
                      fontSize: 16,
                      fontWeight: 500,
                      color: isActive
                        ? "var(--color-primary-light)"
                        : "var(--color-text-secondary)",
                      textDecoration: "none",
                      background: isActive
                        ? "rgba(16, 185, 129, 0.1)"
                        : "transparent",
                    }}
                  >
                    <link.icon size={20} />
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {user ? (
                <>
                  <Link
                    href="/sell"
                    className="btn-primary"
                    style={{
                      textDecoration: "none",
                      textAlign: "center",
                    }}
                  >
                    <Plus size={16} />
                    Sell Item
                  </Link>
                  <Link
                    href="/profile"
                    className="btn-secondary"
                    style={{
                      textDecoration: "none",
                      textAlign: "center",
                    }}
                  >
                    <User size={16} />
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="btn-ghost"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      width: "100%",
                    }}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="btn-secondary"
                    style={{
                      textDecoration: "none",
                      textAlign: "center",
                    }}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="btn-primary"
                    style={{
                      textDecoration: "none",
                      textAlign: "center",
                    }}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 55,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(4px)",
            }}
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hidden-mobile {
          display: flex !important;
        }
        .show-mobile {
          display: none !important;
        }
        @media (max-width: 768px) {
          .hidden-mobile {
            display: none !important;
          }
          .show-mobile {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
