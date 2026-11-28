import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { projects } from "../../data/content";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="03"
          label="Karya"
          title="Proyek"
          lead="Proyek yang saya bangun dari nol, lengkap dengan teknologi dan fitur utamanya."
        />

        {projects.map((project) => (
          <Reveal key={project.id}>
            <article className="portfolio-card grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-8">
            <div className="lg:col-span-7">
              <div className="arcade-frame group overflow-hidden">
                <img
                  src={project.image}
                  alt={`Tangkapan layar ${project.name}`}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  width="1200"
                  height="750"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                Proyek 01
              </p>
              <h3 className="mt-3 font-display text-4xl leading-none tracking-[-0.01em]">
                {project.name}
              </h3>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-muted">
                {project.description}
              </p>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed">
                {project.detail}
              </p>

              <div className="mt-8 border-t border-line pt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Teknologi
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="arcade-label border-2 border-ink bg-signal px-3 py-1.5 text-[10px] text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Fitur
                </p>
                <ul className="mt-3 space-y-1.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {(project.github || project.liveDemo) && (
                <div className="mt-8 flex flex-wrap gap-6">
                  {project.github && (
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                    >
                      GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
