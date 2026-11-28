import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { finalCta } from "../../data/content";

export default function FinalCTA() {
  return (
    <section className="border-y-[3px] border-ink bg-signal py-24 text-ink md:py-32">
      <Reveal>
        <Container>
          <p className="arcade-label text-[11px] text-ink">
            Kolaborasi
          </p>

          <h2 className="arcade-heading mt-6 max-w-[20ch] text-[clamp(3rem,7vw,6rem)] leading-[0.88]">
            {finalCta.headline}
          </h2>

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Button href="#contact">
              {finalCta.cta}
              <ArrowUpRight size={16} />
            </Button>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-ink">
              {finalCta.description}
            </p>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
