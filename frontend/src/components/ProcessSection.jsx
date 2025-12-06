import React from "react";
import { Check } from "lucide-react";
import { installationSteps } from "../mock";

const ProcessSection = () => {
  return (
    <section
      id="process"
      style={{
        padding: "120px 0",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      <div className="container-custom">
        <div
          className="animate-on-scroll"
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <h2 className="display-large" style={{ marginBottom: "20px" }}>
            Процес{" "}
            <span style={{ color: "var(--brand-yellow)" }}>встановлення</span>
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Від першої консультації до ключів від вашого нового будинку за 6 простих
            кроків
          </p>
        </div>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "40px",
              top: "0",
              bottom: "0",
              width: "2px",
              background: "linear-gradient(180deg, var(--brand-yellow), var(--brand-pink))",
            }}
            className="timeline-line"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
            {installationSteps.map((step, index) => (
              <div
                key={index}
                className="animate-on-scroll"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "40px",
                  position: "relative",
                }}
              >
                {/* Step number circle */}
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    background: index % 2 === 0 ? "var(--brand-yellow)" : "var(--brand-pink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    fontWeight: "700",
                    color: "#000",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {step.step}
                </div>

                {/* Content */}
                <div
                  style={{
                    flex: 1,
                    padding: "30px",
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-subtle)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(10px)";
                    e.currentTarget.style.borderColor = "var(--brand-yellow)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)";
                    e.currentTarget.style.borderColor = "var(--border-subtle)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "15px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <h3 className="heading-2">{step.title}</h3>
                    <span
                      style={{
                        padding: "6px 16px",
                        background: "rgba(255, 215, 0, 0.1)",
                        border: "1px solid rgba(255, 215, 0, 0.3)",
                        color: "var(--brand-yellow)",
                        fontSize: "14px",
                        fontWeight: "600",
                      }}
                    >
                      {step.duration}
                    </span>
                  </div>
                  <p className="body-medium">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="animate-on-scroll"
          style={{
            marginTop: "80px",
            padding: "60px",
            background: "linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 105, 180, 0.1))",
            border: "1px solid var(--border-medium)",
            textAlign: "center",
          }}
        >
          <h3 className="heading-1" style={{ marginBottom: "20px" }}>
            Готові почати будівництво?
          </h3>
          <p className="body-large" style={{ marginBottom: "30px", maxWidth: "600px", margin: "0 auto 30px" }}>
            Залишіть заявку і отримайте безкоштовну консультацію та розрахунок
            вартості проекту
          </p>
          <button
            className="btn-primary"
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            style={{ margin: "0 auto" }}
          >
            Замовити консультацію
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default ProcessSection;