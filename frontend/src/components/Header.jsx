import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled
          ? "rgba(0, 0, 0, 0.95)"
          : "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(10px)",
        borderBottom: isScrolled
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "none",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <div
        className="container-custom"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "80px",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            fontWeight: "700",
            cursor: "pointer",
          }}
          onClick={() => scrollToSection("hero")}
        >
          <span style={{ color: "var(--brand-yellow)" }}>Модуль</span>
          <span style={{ color: "var(--text-primary)" }}>Дім</span>
        </div>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: "flex",
            gap: "40px",
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {[
            { label: "Переваги", id: "benefits" },
            { label: "Каталог", id: "catalog" },
            { label: "Процес", id: "process" },
            { label: "Відгуки", id: "testimonials" },
            { label: "Контакти", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.target.style.color = "var(--brand-yellow)")
              }
              onMouseLeave={(e) =>
                (e.target.style.color = "var(--text-muted)")
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            display: "none",
          }}
          className="mobile-menu-btn"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: "rgba(0, 0, 0, 0.98)",
            padding: "20px",
            display: "none",
          }}
          className="mobile-menu"
        >
          {[
            { label: "Переваги", id: "benefits" },
            { label: "Каталог", id: "catalog" },
            { label: "Процес", id: "process" },
            { label: "Відгуки", id: "testimonials" },
            { label: "Контакти", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                display: "block",
                width: "100%",
                background: "none",
                border: "none",
                color: "var(--text-primary)",
                fontSize: "18px",
                fontWeight: "500",
                padding: "15px 0",
                textAlign: "left",
                cursor: "pointer",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;