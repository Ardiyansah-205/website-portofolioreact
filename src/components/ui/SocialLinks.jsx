export default function SocialLinks({ items, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((social) => {
        const content = (
          <>
            <img
              src={social.icon}
              alt=""
              aria-hidden="true"
              width="20"
              height="20"
              className={`h-5 w-5 ${social.invertOnDark ? "dark:invert" : ""}`}
            />
            <span>{social.name}</span>
          </>
        );

        return (
          <li key={social.name}>
            {social.href ? (
              <a
                href={social.href}
                className="arcade-outline inline-flex min-h-11 items-center gap-2 border-2 border-ink bg-surface px-3 text-sm font-bold text-ink transition-colors hover:bg-signal hover:text-signal-ink"
              >
                {content}
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 border-2 border-line bg-surface px-3 text-sm font-bold text-ink">
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
