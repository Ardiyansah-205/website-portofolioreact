/**
 * Reusable Container: lebar maksimum dan padding horizontal yang sama di tiap section.
 */
export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-6 md:px-12 ${className}`}>
      {children}
    </div>
  );
}
