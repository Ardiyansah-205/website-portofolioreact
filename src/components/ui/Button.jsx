/**
 * Reusable Button. Satu gaya utama (solid), satu outline, satu link.
 * Mendukung elemen <button> dan <a>.
 */
export default function Button({
  children,
  href,
  variant = "solid",
  className = "",
  icon,
  disabled,
  onClick,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 text-sm font-bold tracking-wide transition-[transform,background-color,color,border-color,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    solid: "arcade-outline min-h-11 bg-accent px-6 py-3 text-paper hover:bg-signal hover:text-signal-ink",
    outline: "arcade-outline min-h-11 bg-surface px-6 py-3 text-ink hover:bg-signal hover:text-signal-ink",
    link: "min-h-11 p-0 text-ink underline-offset-4 decoration-accent hover:text-accent hover:underline",
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={href}
      onClick={onClick}
      disabled={href ? undefined : disabled}
      aria-disabled={disabled || undefined}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </Tag>
  );
}
