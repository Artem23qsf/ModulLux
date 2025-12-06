import React, { useState } from "react";
import { ArrowRight, Home, Maximize } from "lucide-react";
import { catalogHomes } from "../mock";

const CatalogSection = () => {
  const [selectedHome, setSelectedHome] = useState(null);

  return (
    <section
      id="catalog"
      style={{
        padding: "120px 0",
        background: "var(--bg-secondary)",
      }}
    >
      <div className="container-custom">
        <div
          className="animate-on-scroll"
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <h2 className="display-large" style={{ marginBottom: "20px" }}>
            Каталог{" "}
            <span style={{ color: "var(--brand-pink)" }}>моделей</span>
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Оберіть ідеальну модель для вашої родини. Кожен будинок можна
            адаптувати під ваші потреби.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "40px",
          }}
        >
          {catalogHomes.map((home) => (
            <div
              key={home.id}
              className="animate-on-scroll"
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-subtle)",
                overflow: "hidden",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.borderColor = "var(--brand-pink)";
                e.currentTarget.style.boxShadow =
                  "0 20px 60px rgba(255, 105, 180, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "var(--border-subtle)";
                e.currentTarget.style.boxShadow = "none";
              }}
              onClick={() => setSelectedHome(home)}
            >
              <div
                style={{
                  width: "100%",
                  height: "280px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <img
                  src={home.image}
                  alt={home.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    background: "var(--brand-yellow)",
                    color: "#000",
                    padding: "8px 16px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {home.price}
                </div>
              </div>

              <div style={{ padding: "30px" }}>
                <h3 className="heading-2" style={{ marginBottom: "10px" }}>
                  {home.name}
                </h3>
                <p
                  className="body-medium"
                  style={{ marginBottom: "20px", minHeight: "50px" }}
                >
                  {home.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Maximize size={18} color="var(--brand-yellow)" />
                    <span className="body-medium">{home.area}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Home size={18} color="var(--brand-pink)" />
                    <span className="body-medium">{home.rooms}</span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "20px",
                  }}
                >
                  {home.features.slice(0, 3).map((feature, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: "6px 12px",
                        background: "rgba(255, 215, 0, 0.1)",
                        border: "1px solid rgba(255, 215, 0, 0.3)",
                        fontSize: "12px",
                        color: "var(--brand-yellow)",
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <button
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: "transparent",
                    border: "1px solid var(--brand-pink)",
                    color: "var(--brand-pink)",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--brand-pink)";
                    e.currentTarget.style.color = "#000";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--brand-pink)";
                  }}
                >
                  Дізнатися більше
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CatalogSection;