import { useState } from "react";
import { waLink } from "../config";
import Icon from "./Icon.jsx";

export default function Contact({ service, setService }) {
  const [status, setStatus] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          service,
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-cream-soft pt-xl md:pt-section pb-[104px] md:pb-[120px]"
    >
      <div className="max-w-[760px] mx-auto px-md md:px-lg flex flex-col gap-lg">
        <div className="flex flex-col items-center text-center gap-xs">
          <span className="font-mono text-mono-sm uppercase text-orange-deep">
            PROJECT BRIEF
          </span>
          <h2 className="font-display text-section-mobile md:text-section-lg text-ink text-balance">
            Tell me what you’re building.
          </h2>
          <p className="font-body text-body-md text-ink-muted max-w-md text-pretty">
            Prefer instant messaging? Tap the WhatsApp button anytime, or send
            your brief below.
          </p>
        </div>
        <form
          onSubmit={submit}
          className="p-lg md:p-xl rounded-lg bg-surface/80 backdrop-blur-md border border-border-hairline shadow-sm flex flex-col gap-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-mono text-mono-sm uppercase text-ink">
                Your name
              </span>
              <input
                name="name"
                maxLength={100}
                type="text"
                required
                placeholder="Susan Smith"
                className="w-full px-md py-sm rounded bg-cream-soft border border-border-hairline text-ink placeholder:text-ink-muted/60 font-body text-body-md focus:border-orange-deep focus:ring-1 focus:ring-orange-deep outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-mono text-mono-sm uppercase text-ink">
                Work email
              </span>
              <input
                name="email"
                maxLength={200}
                type="email"
                required
                placeholder="you@company.com"
                className="w-full px-md py-sm rounded bg-cream-soft border border-border-hairline text-ink placeholder:text-ink-muted/60 font-body text-body-md focus:border-orange-deep focus:ring-1 focus:ring-orange-deep outline-none"
              />
            </label>
          </div>
          <label className="flex flex-col gap-xs">
            <span className="font-mono text-mono-sm uppercase text-ink">
              Service
            </span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-md py-sm rounded bg-cream-soft border border-border-hairline text-ink font-body text-body-md focus:border-orange-deep focus:ring-1 focus:ring-orange-deep outline-none"
            >
              <option value="Website Development">Website Development</option>
              <option value="Business Automations">Business Automations</option>
              <option value="Custom Software">Custom Software</option>
              <option value="AI Integration">AI Integration</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-mono text-mono-sm uppercase text-ink">
              Project details
            </span>
            <textarea
              name="details"
              maxLength={4000}
              rows={4}
              required
              placeholder="Share your goals, timeline, and what you'd like to build..."
              className="w-full px-md py-sm rounded bg-cream-soft border border-border-hairline text-ink placeholder:text-ink-muted/60 font-body text-body-md focus:border-orange-deep focus:ring-1 focus:ring-orange-deep outline-none resize-y"
            />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-xs px-lg py-sm rounded-full bg-orange-deep/90 hover:bg-orange-deep text-on-orange backdrop-blur-md border border-surface/30 font-mono text-mono-sm uppercase shadow-md transition-all"
            >
              <span>{status === "sending" ? "SENDING…" : "SEND MESSAGE"}</span>
              <Icon name="arrow_forward" className="text-body-md" />
            </button>
            <a
              {...waLink()}
              className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-surface/65 hover:bg-surface/95 text-ink backdrop-blur-md border border-ink/70 font-mono text-mono-sm uppercase transition-all"
            >
              <Icon name="chat" className="text-body-md" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
          <p
            role="status"
            className="font-body text-label-md text-orange-deep"
            hidden={status !== "sent" && status !== "error"}
          >
            {status === "sent"
              ? "Brief received. Mansur will reply by email."
              : "Your message didn’t send. Please try again or use WhatsApp."}
          </p>
        </form>
      </div>
    </section>
  );
}
