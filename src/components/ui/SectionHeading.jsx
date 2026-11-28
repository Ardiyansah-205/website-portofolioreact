import TextReveal from "./TextReveal";

export default function SectionHeading({ index, label, title, lead }) {
  return (
    <header className="mb-12 md:mb-16">
      <div className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
        <span className="arcade-label text-xs text-accent">{index}</span>
        <span className="arcade-label text-[10px] text-muted">{label}</span>
      </div>
      <TextReveal
        text={title}
        className="arcade-heading mt-6 max-w-[18ch] text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.92]"
      />
      {lead && (
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted">
          {lead}
        </p>
      )}
    </header>
  );
}
