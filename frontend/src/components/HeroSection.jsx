import React, { Suspense, lazy } from "react";
import { ArrowRight } from "lucide-react";

const Spline = lazy(() => import("@splinetool/react-spline"));

const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg-primary)",
      }}
      className="grid-pattern"
    >
      <div className="container-custom" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1
              className="display-huge"
              style={{
                marginBottom: "30px",
                lineHeight: "1.1",
              }}
            >
              Ваш <span className="gradient-yellow-pink">Ідеальний</span> Дім За
              <br />
              <span style={{ color: "var(--brand-yellow)" }}>2 Місяці</span>
            </h1>
            <p
              className="body-large"
              style={{
                marginBottom: "40px",
                maxWidth: "600px",
                color: "var(--text-secondary)",
              }}
            >
              Преміальні модульні будинки з індивідуальним дизайном. Екологічно,
              швидко та економічно. Від проекту до ключів за 2-3 місяці.
            </p>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <button
                className="btn-primary"
                onClick={() => scrollToSection("catalog")}
              >
                Переглянути каталог
                <ArrowRight size={20} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => scrollToSection("contact")}
              >
                Отримати консультацію
              </button>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: "40px",
                marginTop: "60px",
                flexWrap: "wrap",
              }}
            >
              {[
                { number: "500+", label: "Встановлених будинків" },
                { number: "2-3", label: "Місяці встановлення" },
                { number: "10", label: "Років гарантії" },
              ].map((stat, index) => (
                <div key={index}>
                  <div
                    style={{
                      fontSize: "36px",
                      fontWeight: "700",
                      color: "var(--brand-yellow)",
                      marginBottom: "5px",
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D Spline */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "700px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Suspense
              fallback={
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                  }}
                >
                  Завантаження 3D...
                </div>
              }
            >
              <Spline
                scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                style={{
                  width: "700px",
                  height: "700px",
                  overflow: "visible",
                }}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;