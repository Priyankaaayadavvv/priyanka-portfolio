"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageSquare, Send } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_EDITORIAL } from "@/lib/motion";

type SendStatus = "idle" | "sending" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 1500;
const COOLDOWN_MS = 20000;

/**
 * Chat-style "Message Me" section sending directly to Priyanka's email via Web3Forms.
 * - Uses NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (never hardcodes secrets).
 * - Never fakes "sent": only reports success when Web3Forms responds with success: true.
 * - Includes client validation, hidden honeypot, minimum fill-time check, and cooldown.
 */
export function MessageMeSection({
  onMessageSent,
}: {
  onMessageSent?: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const mountedAtRef = useRef<number>(0);
  const lastSentAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SendStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [sentPreview, setSentPreview] = useState<{ name: string; message: string } | null>(null);

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please write a short message (at least 10 characters).";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    // Basic spam checks: honeypot + fill time + cooldown
    if (botcheck) {
      setStatus("error");
      setFeedback("Unable to send message. Please email directly instead.");
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < MIN_FILL_MS) {
      setStatus("error");
      setFeedback("Please take a second to review your message before sending.");
      return;
    }

    if (lastSentAtRef.current > 0 && now - lastSentAtRef.current < COOLDOWN_MS) {
      setStatus("error");
      setFeedback("Please wait a few seconds before sending another message.");
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields before sending.");
      return;
    }

    if (!accessKey) {
      setStatus("error");
      setFeedback(
        `This form needs a Web3Forms access key configured before it can send. You can email directly at ${personalProfile.email}.`
      );
      return;
    }

    setStatus("sending");
    setFeedback("Sending your message…");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio message from ${name.trim()}`,
          from_name: name.trim(),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: "",
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !data?.success) {
        setStatus("error");
        setFeedback(
          data?.message ||
            `Message could not be sent. Please try again or email ${personalProfile.email}.`
        );
        return;
      }

      lastSentAtRef.current = Date.now();
      setSentPreview({ name: name.trim(), message: message.trim() });
      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out.");
      onMessageSent?.();
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. Please check your connection or email ${personalProfile.email}.`
      );
    }
  }

  return (
    <section
      id="message-me"
      className="section message-me-section"
      aria-label="Message Me"
    >
      <div className="msg-inner">
        <header className="section-header-clean msg-header">
          <h2>Message me</h2>
          <p>Drop a quick note below — it goes straight to my inbox.</p>
        </header>

        <motion.div
          className="msg-chat-shell"
          initial={reduceMotion ? false : { opacity: 0.35, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        >
          {/* Chat window top bar */}
          <div className="msg-chat-top">
            <div className="msg-chat-identity">
              <span className="msg-avatar-badge" aria-hidden="true">
                <MessageSquare size={17} />
              </span>
              <div>
                <strong>Say hello</strong>
                <span>Reply goes to your email</span>
              </div>
            </div>
            <span className="msg-status-chip">
              <i aria-hidden="true" />
              Direct inbox
            </span>
          </div>

          {/* Chat bubble stream */}
          <div className="msg-thread" aria-live="polite">
            <div className="msg-bubble is-incoming">
              <p>Hi! Leave your name, email, and message below to send me a direct note.</p>
            </div>

            {sentPreview && status === "success" && (
              <>
                <div className="msg-bubble is-outgoing">
                  <span className="msg-bubble-meta">{sentPreview.name}</span>
                  <p>{sentPreview.message}</p>
                </div>
                <div className="msg-bubble is-incoming is-success">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <p>Message sent! Thanks for reaching out.</p>
                </div>
              </>
            )}
          </div>

          {/* Form composer */}
          <form onSubmit={handleSubmit} className="msg-form" noValidate>
            {/* Hidden spam honeypot */}
            <div className="msg-honeypot" aria-hidden="true">
              <label htmlFor="msg-botcheck">Leave this empty</label>
              <input
                id="msg-botcheck"
                name="botcheck"
                type="checkbox"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />
            </div>

            <div className="msg-row-two">
              <div className="msg-field">
                <label htmlFor="msg-name">Name</label>
                <input
                  id="msg-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name…"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "msg-name-err" : undefined}
                  required
                />
                {errors.name && (
                  <span id="msg-name-err" className="msg-field-err">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="msg-field">
                <label htmlFor="msg-email">Email</label>
                <input
                  id="msg-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@example.com…"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "msg-email-err" : undefined}
                  required
                />
                {errors.email && (
                  <span id="msg-email-err" className="msg-field-err">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="msg-field">
              <label htmlFor="msg-body">Message</label>
              <textarea
                id="msg-body"
                name="message"
                rows={4}
                autoComplete="off"
                placeholder="Write your message here…"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "msg-body-err" : undefined}
                required
              />
              {errors.message && (
                <span id="msg-body-err" className="msg-field-err">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Live feedback status */}
            {status !== "idle" && feedback && (
              <div
                className={`msg-feedback is-${status}`}
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {status === "sending" && <Loader2 size={15} className="msg-spin" aria-hidden="true" />}
                {status === "success" && <CheckCircle2 size={15} aria-hidden="true" />}
                {status === "error" && <AlertCircle size={15} aria-hidden="true" />}
                <span>{feedback}</span>
              </div>
            )}

            <div className="msg-form-footer">
              <a href={`mailto:${personalProfile.email}`} className="msg-direct-mail">
                <Mail size={14} aria-hidden="true" />
                <span>{personalProfile.email}</span>
              </a>

              <button
                type="submit"
                className="msg-send-btn"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={15} className="msg-spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
