"use client";

import Link from "next/link";
import { Recycle, Mail, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Marketplace", href: "/marketplace" },
    { label: "Sell an Item", href: "/sell" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Categories", href: "/marketplace" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Sustainability", href: "/about" },
    { label: "Careers", href: "/about" },
    { label: "Contact", href: "/about" },
  ],
  Support: [
    { label: "Help Center", href: "/how-it-works" },
    { label: "Safety Tips", href: "/how-it-works" },
    { label: "Terms of Service", href: "/about" },
    { label: "Privacy Policy", href: "/about" },
  ],
};

export default function Footer() {
  return (
    <footer className="regoods-footer">
      {/* Top Glow */}
      <div className="footer-glow" />

      <div className="section-container" style={{ paddingTop: 60, paddingBottom: 30 }}>
        {/* Main Footer Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <Link href="/" className="footer-brand-link">
              <div className="footer-brand-icon">
                <Recycle size={20} color="white" />
              </div>
              <span className="gradient-text footer-brand-text">
                ReGoods
              </span>
            </Link>
            <p className="footer-brand-desc">
              Giving pre-owned goods a second chance. Join our community and make
              sustainable choices that matter.
            </p>
            <div className="footer-contact-info">
              <span className="footer-contact-item">
                <Mail size={14} /> hello@regoods.com
              </span>
              <span className="footer-contact-item">
                <MapPin size={14} /> Jakarta, Indonesia
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="footer-column-title">
                {title}
              </h4>
              <ul className="footer-link-list">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} ReGoods. All rights reserved. Built for
            a sustainable future.
          </p>
          <div className="footer-socials">
            {["Twitter", "Instagram", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                className="footer-social-link"
              >
                {social}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .regoods-footer {
          background: var(--color-bg-secondary);
          border-top: 1px solid var(--color-glass-border);
          position: relative;
          overflow: hidden;
        }
        .footer-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.4), transparent);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }
        .footer-brand-link {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          margin-bottom: 16px;
        }
        .footer-brand-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .footer-brand-text {
          font-size: 22px;
          font-weight: 800;
        }
        .footer-brand-desc {
          font-size: 14px;
          color: var(--color-text-muted);
          line-height: 1.7;
          margin-bottom: 20px;
          max-width: 280px;
        }
        .footer-contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
          color: var(--color-text-muted);
        }
        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .footer-column-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 16px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .footer-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-link-list li {
          margin-bottom: 10px;
        }
        .footer-link {
          font-size: 14px;
          color: var(--color-text-muted);
          text-decoration: none;
          transition: color 250ms ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .footer-link:hover {
          color: var(--color-primary-light);
        }
        .footer-bottom {
          border-top: 1px solid var(--color-glass-border);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-copyright {
          font-size: 13px;
          color: var(--color-text-muted);
        }
        .footer-socials {
          display: flex;
          gap: 20px;
        }
        .footer-social-link {
          font-size: 13px;
          color: var(--color-text-muted);
          text-decoration: none;
          transition: color 250ms ease;
          display: flex;
          align-items: center;
          gap: 3px;
        }
        .footer-social-link:hover {
          color: var(--color-primary-light);
        }
      `}</style>
    </footer>
  );
}
