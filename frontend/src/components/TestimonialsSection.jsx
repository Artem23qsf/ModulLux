import React from "react";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../mock";

const TestimonialsSection = () => {
  return (
    <section
      id="testimonials"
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
            Відгуки{" "}
            <span style={{ color: "var(--brand-pink)" }}>клієнтів</span>
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Що кажуть люди, які вже живуть у наших будинках
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "40px",
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-on-scroll"
              style={{
                padding: "40px",
                background: "var(--bg-primary)",
                border: "1px solid var(--border-subtle)",
                position: "relative",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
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
            >
              {/* Quote icon */}
              <Quote
                size={48}
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  color: "rgba(255, 215, 0, 0.2)",
                }}
              />

              {/* Rating */}
              <div style={{ display: "flex", gap: "5px", marginBottom: "20px" }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="var(--brand-yellow)" color="var(--brand-yellow)" />
                ))}
              </div>

              {/* Text */}
              <p
                className="body-medium"
                style={{
                  marginBottom: "30px",
                  fontStyle: "italic",
                  lineHeight: "1.8",
                }}
              >
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div
                style={{
                  paddingTop: "20px",
                  borderTop: "1px solid var(--border-subtle)",
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    fontSize: "18px",
                    marginBottom: "5px",
                  }}
                >
                  {testimonial.name}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    marginBottom: "5px",
                  }}
                >
                  {testimonial.location}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "var(--brand-yellow)",
                  }}
                >
                  {testimonial.model}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;