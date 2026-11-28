import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { certifications } from "../../data/content";

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="certifications" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="06"
          label="Sertifikasi"
          title="Bukti Belajar"
          lead="Sertifikat dan pelatihan yang saya selesaikan untuk memperkuat dasar teknis."
        />

        {certifications.map((cert) => (
          <Reveal key={cert.id}>
            <article className="portfolio-card grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-8">
            <div className="lg:col-span-5">
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => setSelected(cert)}
                  aria-label={`Perbesar ${cert.name}`}
                  className="arcade-frame group block w-full overflow-hidden text-left"
                >
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                    width="800"
                    height="600"
                  />
                </button>
              ) : (
                <div className="flex aspect-[4/3] flex-col justify-between border-[3px] border-ink bg-surface p-6 md:p-8">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
                    Sertifikat
                  </span>
                  <span className="font-display text-3xl leading-tight tracking-[-0.01em]">
                    {cert.name}
                  </span>
                  <span className="text-xs text-muted">
                    {cert.issuer} · {cert.date}
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                Sertifikasi 01
              </p>
              <h3 className="mt-3 max-w-[24ch] font-display text-4xl leading-none tracking-[-0.01em]">
                {cert.name}
              </h3>

              <dl className="mt-8 border-t border-line">
                <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Penerbit
                  </dt>
                  <dd className="text-[15px] sm:col-span-2">{cert.issuer}</dd>
                </div>
                <div className="grid gap-2 border-b border-line py-4 sm:grid-cols-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Tahun
                  </dt>
                  <dd className="text-[15px] sm:col-span-2">{cert.date}</dd>
                </div>
              </dl>

              {cert.verify && (
                <a
                  href={cert.verify}
                  className="mt-6 inline-block text-sm font-medium underline-offset-4 hover:underline"
                >
                  Verifikasi sertifikat
                </a>
              )}
            </div>
            </article>
          </Reveal>
        ))}
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={reduce ? { duration: 0 } : undefined}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={reduce ? { duration: 0 } : undefined}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-auto border border-line bg-paper"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau"
                 className="absolute right-3 top-3 grid h-11 w-11 place-items-center border border-muted bg-paper text-ink"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.name}
                className="max-h-[70vh] w-full object-contain"
              />
              <div className="border-t border-line p-4">
                <p className="font-medium">{selected.name}</p>
                <p className="text-sm text-muted">
                  {selected.issuer} · {selected.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
