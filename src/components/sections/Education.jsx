import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { education } from "../../data/content";

export default function Education() {
  return (
    <section id="education" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="05"
          label="Pendidikan"
          title="Belajar"
          lead="Dasar formal yang saya pakai untuk memahami cara kerja sistem dan perangkat lunak."
        />

        {education.map((edu) => (
          <Reveal key={edu.id}>
            <article className="portfolio-card grid gap-6 p-5 md:grid-cols-12 md:gap-8 md:p-7">
            <p className="font-display text-2xl leading-none md:col-span-3">
              {edu.period}
            </p>

            <div className="md:col-span-9">
              <h3 className="font-display text-4xl leading-none tracking-[-0.01em]">
                {edu.institution}
              </h3>
              <p className="mt-3 text-lg">{edu.program}</p>
              <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted">
                {edu.detail}
              </p>
            </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
