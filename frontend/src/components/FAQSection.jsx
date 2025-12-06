import React from "react";
import { faqData } from "../mock";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const FAQSection = () => {
  return (
    <section
      id="faq"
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
            Часті{" "}
            <span style={{ color: "var(--brand-pink)" }}>запитання</span>
          </h2>
          <p className="body-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Відповіді на найпопулярніші запитання про модульні будинки
          </p>
        </div>

        <div
          className="animate-on-scroll"
          style={{
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqData.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                  marginBottom: "15px",
                  padding: "10px 20px",
                }}
              >
                <AccordionTrigger
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "var(--text-primary)",
                    textAlign: "left",
                  }}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent
                  style={{
                    fontSize: "16px",
                    color: "var(--text-secondary)",
                    lineHeight: "1.7",
                    paddingTop: "15px",
                  }}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;