import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../ui/ThemeContext";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { navigation, profile } from "../../data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
          isScrolled || isOpen
          ? "border-ink bg-paper shadow-[0_3px_0_var(--color-ink)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <Container className="flex h-[72px] items-center justify-between gap-6">
          <a
            href="#home"
            className="arcade-label flex h-full items-center text-lg leading-none tracking-tight transition-colors hover:text-accent"
            onClick={() => setIsOpen(false)}
          >
            {profile.firstName}
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
            {navigation.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex min-h-11 items-center border-2 border-transparent px-3 text-[13px] font-bold tracking-wide text-ink transition-colors hover:border-ink hover:bg-signal hover:text-signal-ink"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="arcade-outline grid h-11 w-11 place-items-center border-2 bg-surface text-ink"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Button href="#contact" className="px-5 py-2.5 text-[13px]">
              Hubungi Saya
            </Button>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="arcade-outline grid h-11 w-11 place-items-center bg-surface text-ink"
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              className="arcade-outline grid h-11 w-11 place-items-center bg-surface text-ink"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </Container>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="mobile-menu-enter fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t-[3px] border-ink bg-paper px-6 py-8 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col">
            {navigation.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="arcade-label flex min-h-16 items-baseline gap-4 border-b-2 border-ink py-5 text-xl"
              >
                <span className="text-xs text-accent">0{index + 1}</span>
                {link.name}
              </a>
            ))}
          </nav>
          <Button
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-8 w-full"
          >
            Hubungi Saya
          </Button>
        </div>
      )}
    </>
  );
}
