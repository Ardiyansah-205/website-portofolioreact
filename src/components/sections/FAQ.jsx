import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { faqs } from "../../data/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="07"
          label="FAQ"
          title="Pertanyaan"
          lead="Hal-hal yang sering ditanyakan tentang profil, kemampuan, dan cara menghubungi saya."
        />

        <Reveal>
          <div className="border-t border-line">
            {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium transition-colors hover:text-accent"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`text-xl leading-none transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={reduce ? undefined : { height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.25, ease: "easeOut" }
                      }
                      className="overflow-hidden"
                    >
                      <p className="max-w-[70ch] pb-5 text-[15px] leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
