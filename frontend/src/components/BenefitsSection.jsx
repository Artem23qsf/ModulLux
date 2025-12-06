import React from "react";
import { Zap, DollarSign, Leaf, Award, Settings, Shield } from "lucide-react";
import { benefits } from "../mock";

const iconMap = {
  Zap,
  DollarSign,
  Leaf,
  Award,
  Settings,
  Shield,
};

const BenefitsSection = () => {
  return (
    <section
      id="benefits"
      style={{
        padding: "120px 0",
        background: "var(--bg-primary)",
      }}
    >
      <div className="container-custom">
        <div
          className="animate-on-scroll"
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <h2 className="display-large" style={{ marginBottom: "20px" }}>
            Чому обирають{" "}
            <span style={{ color: "var(--brand-yellow)" }}>нас</span>?
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Модульні будинки — це сучасне рішення для тих, хто цінує якість,
            швидкість та комфорт
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "40px",
          }}
        >
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon];
            return (
              <div
                key={index}
                className="animate-on-scroll"
                style={{
                  padding: "40px",
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "0",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.borderColor = "var(--brand-yellow)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 60px rgba(255, 215, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: index % 2 === 0 ? "var(--brand-yellow)" : "var(--brand-pink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  {IconComponent && <IconComponent size={28} color="#000" />}
                </div>
                <h3 className="heading-2" style={{ marginBottom: "15px" }}>
                  {benefit.title}
                </h3>
                <p className="body-medium">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;