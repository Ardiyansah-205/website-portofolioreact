import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SocialLinks from "../ui/SocialLinks";
import Lanyard from "../ui/Lanyard";
import { hero, profile } from "../../data/content";

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="flex min-h-[100svh] flex-col justify-center border-b-[3px] border-ink pt-[72px]"
    >
      <Container className="py-8 md:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:gap-12">
          <div>
            <motion.p {...rise(0)} className="arcade-label text-[11px] text-accent">
              {hero.label}
            </motion.p>

            <motion.h1
              {...rise(0.08)}
              className="arcade-heading mt-5 text-[clamp(2.5rem,6.5vw,6.5rem)] leading-[0.82]"
            >
              {profile.firstName}
              <span className="mt-2 block text-[0.4em] leading-none text-muted">
                {profile.lastName}
              </span>
            </motion.h1>

            <div className="mt-8 lg:mt-12">
              <motion.p
                {...rise(0.12)}
                className="arcade-label max-w-[32ch] text-xs leading-relaxed text-ink"
              >
                {profile.role}
              </motion.p>
              <motion.p
                {...rise(0.2)}
                className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted md:text-base"
              >
                {profile.description}
              </motion.p>
              <motion.div
                {...rise(0.28)}
                className="mt-6 flex flex-wrap items-center gap-5"
              >
                <Button href="#projects">
                  Lihat Proyek
                  <ArrowUpRight size={16} />
                </Button>
                <Button href="#contact" variant="link">
                  Hubungi Saya
                </Button>
              </motion.div>
              <div className="mt-7">
                <p className="arcade-label text-[10px] text-muted">Media Sosial</p>
                <SocialLinks items={hero.socials} className="mt-3" />
              </div>
            </div>
          </div>

          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative -mx-6 w-[calc(100%+3rem)] max-w-[100vw] lg:mx-0 lg:w-full lg:max-w-none"
          >
            <Lanyard
              frontImage={profile.photo}
              fallbackImage={profile.photo}
              fallbackAlt={`Foto ${profile.name}`}
              imageFit="contain"
              breeze={0}
            />
          </motion.figure>
        </div>

        <motion.dl
          {...rise(0.32)}
          className="mt-8 grid gap-4 border-t-2 border-ink pt-4 sm:grid-cols-3"
        >
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="arcade-label text-[10px] text-muted">{fact.label}</dt>
              <dd className="mt-1 text-sm font-bold text-ink">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
