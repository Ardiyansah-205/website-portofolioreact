import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { about } from "../../data/content";

export default function About() {
  return (
    <section id="about" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="01"
          label="Tentang"
          title="Profil"
          lead="Latar belakang, minat, dan arah yang sedang saya bangun di bidang perangkat lunak."
        />

        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <blockquote className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.15] tracking-[-0.01em]">
                “{about.goals}”
              </blockquote>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-[62ch] text-[17px] leading-relaxed text-muted">
                {about.description}
              </p>

              <dl className="mt-10 border-t border-line">
                <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Pendidikan
                  </dt>
                  <dd className="text-[15px] sm:col-span-2">{about.education}</dd>
                </div>
                <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Minat
                  </dt>
                  <dd className="flex flex-wrap gap-x-4 gap-y-1 text-[15px] sm:col-span-2">
                    {about.interests.map((interest) => (
                      <span key={interest}>{interest}</span>
                    ))}
                  </dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Tujuan
                  </dt>
                  <dd className="max-w-[52ch] text-[15px] leading-relaxed sm:col-span-2">
                    {about.goals}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
