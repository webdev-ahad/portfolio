import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "5bb7f674-7992-4375-9cfb-3b553ba7ab1d";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Notice = { type: "success" | "error"; text: string } | null;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setNotice({ type: "error", text: "Please enter your name." });
      return;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setNotice({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!trimmedMessage) {
      setNotice({ type: "error", text: "Please write a message." });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio inquiry from ${trimmedName}`,
          from_name: "Ahad Suleman Portfolio",
          to: portfolio.email,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        setNotice({
          type: "error",
          text: data.message || "Something went wrong. Please try again or message me on WhatsApp.",
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setNotice({
        type: "success",
        text: "Message sent! I will reply within 24 hours.",
      });
    } catch {
      setNotice({
        type: "error",
        text: "Network error. Please try again or message me directly on WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="below-fold-section relative overflow-hidden py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-72 w-72 translate-x-1/3 rounded-full bg-emerald-500/[0.05] blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal index={0}>
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Currently available - replies within 24h
              </div>

              <SectionHeading
                eyebrow="Contact"
                title="Let's build something great."
                subtitle="Have a project, freelance task, or junior role in mind? Send me a message below and I'll get back to you within 24 hours."
              />

              <div className="gpu-card relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-950/50 p-6 shadow-lg shadow-black/20">
                <div className="pointer-events-none absolute -right-10 top-0 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl" />
                <div className="relative">
                  <div className="text-sm font-semibold tracking-tight text-white">Direct</div>
                  <div className="mt-2 break-all text-sm text-slate-300">{portfolio.email}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/20 hover:bg-white/10"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(portfolio.email);
                          setCopiedEmail(true);
                          setTimeout(() => setCopiedEmail(false), 2000);
                        } catch {
                          setNotice({
                            type: "error",
                            text: "Could not copy email. Please copy manually.",
                          });
                        }
                      }}
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-300" />
                      ) : (
                        <Copy className="h-4 w-4 text-emerald-200" />
                      )}
                      {copiedEmail ? "Email copied" : "Copy email"}
                    </button>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {portfolio.socials.map((s) => {
                      const Icon = s.icon;
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/20 hover:bg-white/10"
                        >
                          <Icon className="h-4 w-4 text-emerald-200" />
                          {s.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal index={1}>
            <div className="grid gap-4">
              <form
                noValidate
                className="gpu-card relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-950/50 p-6 shadow-lg shadow-black/20"
                onSubmit={handleSubmit}
              >
                <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl" />
                <div className="relative grid gap-4">
                  {notice ? (
                    <div
                      role="status"
                      className={[
                        "rounded-2xl border px-4 py-3 text-sm",
                        notice.type === "success"
                          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
                          : "border-rose-400/30 bg-rose-500/10 text-rose-100",
                      ].join(" ")}
                    >
                      {notice.text}
                    </div>
                  ) : null}

                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-slate-200">Name</span>
                    <input
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-12 rounded-xl border border-white/10 bg-slate-950/40 px-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-slate-200">Email</span>
                    <input
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="you@email.com"
                      className="h-12 rounded-xl border border-white/10 bg-slate-950/40 px-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-slate-200">Message</span>
                    <textarea
                      name="message"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="resize-none rounded-xl border border-white/10 bg-slate-950/40 p-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-300 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? "Sending..." : "Send message"}
                    </button>
                  </div>
                </div>
              </form>

              <div className="gpu-card flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 sm:flex-row sm:items-center">
                <div className="text-sm font-medium text-slate-200">
                  Prefer WhatsApp? Message me directly
                </div>
                <a
                  href={portfolio.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-colors duration-200 hover:border-emerald-300/50 hover:bg-emerald-400/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
