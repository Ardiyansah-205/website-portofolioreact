import { useState } from "react";
import { Send } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { contact } from "../../data/content";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const isPlaceholder = (value) => !value || value.includes("[Masukkan");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const channels = [
  !isPlaceholder(contact.email) && {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  !isPlaceholder(contact.whatsapp) && {
    label: "WhatsApp",
    value: contact.whatsapp,
    href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`,
  },
  !isPlaceholder(contact.linkedin) && {
    label: "LinkedIn",
    value: contact.linkedin,
    href: contact.linkedin,
  },
  !isPlaceholder(contact.github) && {
    label: "GitHub",
    value: contact.github,
    href: contact.github,
  },
].filter(Boolean);

const fields = [
  {
    name: "name",
    label: "Nama",
    type: "text",
    placeholder: "Nama lengkap",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "nama@email.com",
    autoComplete: "email",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Nama wajib diisi.";
    if (!formData.email.trim()) next.email = "Email wajib diisi.";
    else if (!isValidEmail(formData.email)) next.email = "Format email tidak valid.";
    if (!formData.subject.trim()) next.subject = "Subjek wajib diisi.";
    if (!formData.message.trim()) next.message = "Pesan wajib diisi.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (isPlaceholder(contact.email)) {
      setFormError(
        "Email kontak belum diatur, jadi pesan belum bisa dikirim. Silakan gunakan kanal kontak yang tersedia."
      );
      return;
    }

    // Tidak ada backend: buka aplikasi email pengguna, tanpa klaim pesan terkirim.
    const body =
      `Nama: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `${formData.message}`;
    const subject = formData.subject || "Pesan dari portofolio";
    const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    setFormData(emptyForm);
  };

  const inputClass =
    "arcade-field w-full px-4 py-3 text-[15px] text-ink placeholder:text-muted transition-colors focus:border-accent";

  return (
    <section id="contact" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          index="08"
          label="Kontak"
          title="Hubungi Saya"
          lead="Terbuka untuk diskusi, kolaborasi, dan peluang kerja di bidang teknologi informasi."
        />

        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted">
              Ceritakan proyek, peran, atau ide yang ingin Anda diskusikan. Saya
              akan membalas lewat kanal yang tersedia.
            </p>

            {channels.length > 0 ? (
              <dl className="mt-10 border-t border-line">
                {channels.map((channel) => (
                  <div
                    key={channel.label}
                    className="grid grid-cols-3 gap-4 border-b border-line py-4"
                  >
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      {channel.label}
                    </dt>
                    <dd className="col-span-2 text-sm">
                      <a
                        href={channel.href}
                        className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                        {...(channel.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {channel.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-10 border-t border-line pt-5 text-sm text-muted">
                Email dan sosial media belum ditambahkan.
              </p>
            )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block text-[10px] uppercase tracking-[0.2em] text-muted"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={formData[field.name]}
                    onChange={handleChange(field.name)}
                    placeholder={field.placeholder}
                    aria-invalid={errors[field.name] ? "true" : "false"}
                    aria-describedby={
                      errors[field.name] ? `${field.name}-error` : undefined
                    }
                    className={`mt-2 ${inputClass} ${
                      errors[field.name] ? "border-accent" : ""
                    }`}
                  />
                  {errors[field.name] && (
                    <p
                      id={`${field.name}-error`}
                      role="alert"
                      className="mt-1.5 text-xs text-accent"
                    >
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-[10px] uppercase tracking-[0.2em] text-muted"
              >
                Subjek
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange("subject")}
                placeholder="Topik pesan"
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className={`mt-2 ${inputClass} ${
                  errors.subject ? "border-accent" : ""
                }`}
              />
              {errors.subject && (
                <p
                  id="subject-error"
                  role="alert"
                  className="mt-1.5 text-xs text-accent"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[10px] uppercase tracking-[0.2em] text-muted"
              >
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange("message")}
                placeholder="Tulis pesan Anda di sini"
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`mt-2 resize-y ${inputClass} ${
                  errors.message ? "border-accent" : ""
                }`}
              />
              {errors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="mt-1.5 text-xs text-accent"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {formError && (
              <p
                role="alert"
                className="border border-accent/40 bg-accent-soft px-4 py-3 text-sm"
              >
                {formError}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit">
                Kirim Pesan
                <Send size={16} />
              </Button>
              <p className="text-xs leading-relaxed text-muted">
                {contact.form.note}
              </p>
            </div>
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
