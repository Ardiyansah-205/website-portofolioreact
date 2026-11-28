import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { skills } from "../../data/content";

const TOOL_ICONS = {
  JavaScript: { src: "/icons/tools/javascript.svg" },
  Python: { src: "/icons/tools/python.svg" },
  Java: { src: "/icons/tools/openjdk.svg" },
  React: { src: "/icons/tools/react.svg" },
  Vue: { src: "/icons/tools/vuedotjs.svg" },
  "Tailwind CSS": { src: "/icons/tools/tailwindcss.svg" },
  HTML5: { src: "/icons/tools/html5.svg" },
  CSS3: { src: "/icons/tools/css.svg" },
  "Node.js": { src: "/icons/tools/nodedotjs.svg" },
  Express: { src: "/icons/tools/express.svg", invertOnDark: true },
  PHP: { src: "/icons/tools/php.svg" },
  MySQL: { src: "/icons/tools/mysql.svg" },
  PostgreSQL: { src: "/icons/tools/postgresql.svg" },
  MongoDB: { src: "/icons/tools/mongodb.svg" },
  Git: { src: "/icons/tools/git.svg" },
  GitHub: { src: "/icons/tools/github.svg", invertOnDark: true },
  Vite: { src: "/icons/tools/vite.svg" },
  XAMPP: { src: "/icons/tools/xampp.svg" },
  "VS Code": { src: "/icons/tools/visualstudiocode.svg" },
};

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-20 md:py-28">
      <Container>
        <SectionHeading
          index="02"
          label="Kemampuan"
          title="Teknologi"
          lead="Perangkat dan bahasa yang saya gunakan untuk membangun antarmuka, server, dan basis data."
        />

        <Reveal>
          <div className="border-t border-line">
            {skills.categories.map((category, index) => (
              <div
                key={category.name}
                className="portfolio-card mb-3 grid gap-4 p-5 md:grid-cols-12 md:gap-8 md:p-6"
              >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="text-[10px] text-muted">
                  0{index + 1}
                </span>
                <h3 className="font-display text-2xl leading-none">
                  {category.name}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {category.items.map((item) => {
                  const icon = TOOL_ICONS[item];
                  return (
                    <li key={item}>
                      <span className="arcade-label inline-flex min-h-9 items-center gap-2 border-2 border-ink bg-surface px-3 py-1.5 text-[10px] text-ink transition-colors hover:bg-signal">
                        {icon && (
                          <img
                            src={icon.src}
                            alt=""
                            width="16"
                            height="16"
                            loading="lazy"
                            className={icon.invertOnDark ? "dark:invert" : ""}
                          />
                        )}
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
