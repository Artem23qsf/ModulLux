import React, { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { Toaster } from "./ui/sonner";
import { toast } from "sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - frontend only
    console.log("Form submitted:", formData);
    toast.success("Дякуємо! Ваша заявка прийнята. Ми зв'яжемося з вами найближчим часом!");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      style={{
        padding: "120px 0",
        background: "var(--bg-primary)",
      }}
    >
      <Toaster position="top-right" />
      <div className="container-custom">
        <div
          className="animate-on-scroll"
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <h2 className="display-large" style={{ marginBottom: "20px" }}>
            Зв'яжіться{" "}
            <span style={{ color: "var(--brand-yellow)" }}>з нами</span>
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Залишіть заявку і отримайте безкоштовну консультацію та розрахунок
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "60px",
          }}
        >
          {/* Contact Info */}
          <div className="animate-on-scroll">
            <h3 className="heading-1" style={{ marginBottom: "30px" }}>
              Контактна інформація
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
              {[
                {
                  icon: Phone,
                  title: "Телефон",
                  text: "+380 (67) 123 45 67",
                  color: "var(--brand-yellow)",
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "info@moduldom.ua",
                  color: "var(--brand-pink)",
                },
                {
                  icon: MapPin,
                  title: "Адреса",
                  text: "м. Київ, вул. Прикладна 1",
                  color: "var(--brand-yellow)",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      gap: "20px",
                      alignItems: "flex-start",
                      padding: "25px",
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-subtle)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.transform = "translateX(10px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border-subtle)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <div
                      style={{
                        width: "50px",
                        height: "50px",
                        background: item.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={24} color="#000" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "var(--text-muted)",
                          marginBottom: "5px",
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: "600",
                          color: "var(--text-primary)",
                        }}
                      >
                        {item.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-on-scroll">
            <form
              onSubmit={handleSubmit}
              style={{
                padding: "40px",
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-medium)",
              }}
            >
              <div style={{ marginBottom: "25px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                >
                  Ім'я *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                    fontSize: "16px",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--brand-yellow)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-subtle)")
                  }
                />
              </div>

              <div style={{ marginBottom: "25px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                >
                  Телефон *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                    fontSize: "16px",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--brand-yellow)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-subtle)")
                  }
                />
              </div>

              <div style={{ marginBottom: "25px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                    fontSize: "16px",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--brand-yellow)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-subtle)")
                  }
                />
              </div>

              <div style={{ marginBottom: "25px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                >
                  Повідомлення
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                    fontSize: "16px",
                    resize: "vertical",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--brand-yellow)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-subtle)")
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%" }}
              >
                Відправити заявку
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;