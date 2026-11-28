import Container from "../ui/Container";
import SocialLinks from "../ui/SocialLinks";
import { footer, profile } from "../../data/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-14 md:py-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a href="#home" className="inline-flex min-h-11 items-center font-display text-3xl leading-none">
              {profile.firstName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {footer.description}
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2">
              {footer.navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
              Lainnya
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Kontak
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Kembali ke atas
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted">
              Media Sosial
            </p>
            <SocialLinks items={footer.socials} className="mt-3" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {footer.copyright}
          </p>
          <p>Dibangun dengan React & Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
}
