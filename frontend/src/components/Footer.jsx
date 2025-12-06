import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      style={{
        background: "var(--bg-primary)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "80px 0 30px",
      }}
    >
      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "60px",
            marginBottom: "60px",
          }}
        >
          {/* Company Info */}
          <div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "var(--brand-yellow)" }}>Модуль</span>
              <span style={{ color: "var(--text-primary)" }}>Дім</span>
            </div>
            <p
              className="body-medium"
              style={{ marginBottom: "20px", maxWidth: "300px" }}
            >
              Преміальні модульні будинки. Ваш ідеальний дім за 2 місяці.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "20px",
                color: "var(--brand-yellow)",
              }}
            >
              Швидкі посилання
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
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
                    textAlign: "left",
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
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "20px",
                color: "var(--brand-pink)",
              }}
            >
              Контакти
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {[
                { icon: Phone, text: "+380 (67) 123 45 67" },
                { icon: Mail, text: "info@moduldom.ua" },
                { icon: MapPin, text: "м. Київ, вул. Прикладна 1" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    style={{ display: "flex", gap: "12px", alignItems: "center" }}
                  >
                    <Icon size={18} color="var(--brand-yellow)" />
                    <span className="body-medium">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: "30px",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <p className="body-medium" style={{ color: "var(--text-muted)" }}>
            © 2025 МодульДім. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;