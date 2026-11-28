import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { experiences } from "../../data/content";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="04"
          label="Pengalaman"
          title="Jejak Kerja"
          lead="Pengalaman magang dan kerja yang membentuk cara saya membangun perangkat lunak."
        />

        <Reveal>
          <div className="border-t border-line">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="portfolio-card mb-3 grid gap-4 p-5 md:grid-cols-12 md:gap-8 md:p-7"
              >
              <p className="font-display text-2xl leading-none md:col-span-3">
                {exp.period}
              </p>

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                  <h3 className="text-lg font-medium">{exp.position}</h3>
                  <span className="text-sm text-muted">· {exp.company}</span>
                  <span className="arcade-label border-2 border-ink bg-signal px-2 py-1 text-[10px] text-ink">
                    {exp.type}
                  </span>
                </div>
                <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted">
                  {exp.description}
                </p>
              </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
