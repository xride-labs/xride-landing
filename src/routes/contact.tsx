import { useId, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "../components/PageHeader";
import { ArrowRight } from "../components/Icons";
import { buttonPrimary } from "../components/buttons";
import { EMAIL, contactTopics, mailto } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

type TopicId = (typeof contactTopics)[number]["id"];
type Errors = Partial<Record<"topic" | "message", string>>;

const field =
  "mt-2 block w-full border-2 border-ink bg-stone px-4 py-3 text-[1.0625rem] text-ink placeholder:text-ink-faint focus-visible:outline-offset-2 aria-[invalid=true]:border-[#b3261e]";

function ContactPage() {
  useSeo("/contact");
  const ids = { name: useId(), topic: useId(), message: useId(), status: useId() };
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<TopicId | "">("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [handedOff, setHandedOff] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!topic) next.topic = "Choose what this is about.";
    if (message.trim().length < 10) next.message = "Write a little more so we can help: at least 10 characters.";
    setErrors(next);
    if (next.topic) return topicRef.current?.focus();
    if (next.message) return messageRef.current?.focus();

    const t = contactTopics.find((x) => x.id === topic)!;
    const who = name.trim();
    const subject = who ? `${t.subject} from ${who}` : t.subject;
    const body = `${message.trim()}\n\n${who || ""}`.trimEnd();
    setHandedOff({ subject, body });
    setCopied("idle");
    window.location.href = mailto(subject, body);
  }

  async function copyMessage() {
    if (!handedOff) return;
    try {
      await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${handedOff.subject}\n\n${handedOff.body}`);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <>
      <PageHeader title="Talk to us." dek="We are a small team, and we read every message." />

      <div className="shell section-follow grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 className="type-wide text-heading">Write a message</h2>
          <p className="mt-3 max-w-[56ch] text-ink-soft">
            This form does not send anything by itself. It opens your email app with the message
            ready to go to {EMAIL}, and you press send.
          </p>

          <form noValidate onSubmit={onSubmit} className="mt-10 flex max-w-[40rem] flex-col gap-7">
            <div>
              <label htmlFor={ids.name} className="font-display text-[1rem] font-[680] [font-stretch:112%]">
                Your name <span className="font-sans font-normal text-ink-faint">(optional)</span>
              </label>
              <input
                id={ids.name}
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
              />
            </div>

            <div>
              <label htmlFor={ids.topic} className="font-display text-[1rem] font-[680] [font-stretch:112%]">
                What is it about?
              </label>
              <select
                id={ids.topic}
                ref={topicRef}
                name="topic"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value as TopicId)}
                aria-invalid={errors.topic ? true : undefined}
                aria-describedby={errors.topic ? `${ids.topic}-err` : undefined}
                className={`${field} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23141412%22%20stroke-width=%222.4%22%3E%3Cpath%20d=%22M6%209l6%206%206-6%22/%3E%3C/svg%3E')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-12`}
              >
                <option value="" disabled>
                  Choose a topic
                </option>
                {contactTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              {errors.topic && (
                <p id={`${ids.topic}-err`} className="mt-2 font-medium text-[#b3261e]">
                  {errors.topic}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={ids.message} className="font-display text-[1rem] font-[680] [font-stretch:112%]">
                Message
              </label>
              <textarea
                id={ids.message}
                ref={messageRef}
                name="message"
                required
                rows={7}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? `${ids.message}-err` : undefined}
                className={`${field} resize-y leading-relaxed`}
              />
              {errors.message && (
                <p id={`${ids.message}-err`} className="mt-2 font-medium text-[#b3261e]">
                  {errors.message}
                </p>
              )}
            </div>

            <div>
              <button type="submit" className={buttonPrimary}>
                Open in my email app <ArrowRight />
              </button>
            </div>

            <div id={ids.status} role="status" aria-live="polite">
              {handedOff && (
                <div className="border-2 border-ink bg-cap px-5 py-5">
                  <p className="font-display font-[700] [font-stretch:112%]">
                    Your email app should now be open with the message filled in.
                  </p>
                  <p className="mt-2">
                    Nothing is sent until you press send there. If no app opened, copy the message
                    and email it to{" "}
                    <a href={mailto(handedOff.subject, handedOff.body)} className="link font-medium">
                      {EMAIL}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={copyMessage}
                    className="mt-4 border-2 border-ink px-4 py-2 font-display font-[680] [font-stretch:112%] transition-colors hover:bg-ink hover:text-cap"
                  >
                    {copied === "done" ? "Copied" : "Copy message"}
                  </button>
                  {copied === "failed" && (
                    <p className="mt-2">Copying is blocked in this browser. Select the text in the form instead.</p>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>

        <aside aria-labelledby="direct-title" className="lg:pt-1">
          <h2 id="direct-title" className="type-wide text-heading">
            Or write directly
          </h2>
          <p className="mt-3">
            <a href={mailto()} className="type-wide link break-all text-[1.35rem]">
              {EMAIL}
            </a>
          </p>
          <ul className="mt-8 border-b-2 border-ink">
            {contactTopics.map((t) => (
              <li key={t.id} className="border-t-2 border-ink py-4">
                <a href={mailto(t.subject)} className="group flex items-start justify-between gap-4">
                  <span>
                    <span className="block font-display font-[700] [font-stretch:112%] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                      {t.label}
                    </span>
                    <span className="mt-1 block text-[0.95rem] text-ink-soft">{t.text}</span>
                  </span>
                  <ArrowRight className="mt-1 size-[1.1em] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-8 flex flex-col gap-4 text-[0.98rem]">
            <div>
              <dt className="font-display font-[700] [font-stretch:112%]">Response time</dt>
              <dd className="mt-1 text-ink-soft">
                We aim to reply within 1–2 business days. For something urgent, put URGENT in the
                subject line.
              </dd>
            </div>
            <div>
              <dt className="font-display font-[700] [font-stretch:112%]">Business hours</dt>
              <dd className="mt-1 text-ink-soft">Monday to Friday, 10 AM to 7 PM IST.</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
