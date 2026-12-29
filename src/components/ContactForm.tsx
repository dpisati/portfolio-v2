"use client";

import { burstAt } from "./buttonSparks";
import { DanielScene } from "@/components/DanielScene";
import sceneStyles from "@/components/DanielScene.module.scss";
import { mailchimp, person } from "@/resources";
import {
  Background,
  Button,
  Column,
  Heading,
  Input,
  type opacity as OpacityType,
  SmartLink,
  Row,
  type SpacingToken,
  Text,
  Textarea,
} from "@once-ui-system/core";
import { checkContact, limits, messageText, type Contact as FormState } from "@/utils/contact";
import { useEffect, useRef, useState } from "react";
import feedback from "./ContactFeedback.module.scss";

interface ContactFormProps extends React.ComponentProps<typeof Column> {}

const initialState: FormState = { name: "", email: "", message: "" };

const outcomes = {
  success: { title: "Message sent", detail: "Thanks for getting in touch! I’ll reply to the email address you shared." },
  invalid: { title: "Let’s check the details", detail: "Please review your name, email and message, then try again." },
  limited: { title: "Message limit reached", detail: "Your draft is still here. Try again in an hour or email me directly." },
  offline: { title: "Connection interrupted", detail: "I couldn’t confirm the send. Your draft is still here. Check your connection before retrying." },
  unconfirmed: { title: "Send not confirmed", detail: "Your draft is still here. Check your inbox for a confirmation before trying again." },
} as const;

type Status = "idle" | "submitting" | keyof typeof outcomes;

export function ContactForm({ ...flex }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const sending = useRef(false);
  const badge = useRef<HTMLDivElement>(null);
  const resultTitle = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const restoreFocus = useRef(false);
  const result = status === "idle" || status === "submitting" ? null : outcomes[status];

  useEffect(() => {
    if (result) resultTitle.current?.focus();
    if (status === "success" && badge.current) return burstAt(badge.current);
    if (status === "idle" && restoreFocus.current) {
      restoreFocus.current = false;
      formRef.current?.querySelector<HTMLInputElement>("#contact-name")?.focus();
    }
  }, [result, status]);

  function returnToForm() {
    restoreFocus.current = true;
    setStatus("idle");
  }

  function update(key: keyof FormState, value: string) {
    const next = { ...form, [key]: value };
    setForm(next);
    if (errors[key]) setErrors({ ...errors, [key]: checkContact(next).errors[key] });
  }

  function checkField(key: keyof FormState) {
    setErrors((previous) => ({ ...previous, [key]: checkContact(form).errors[key] }));
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current || status === "success") return;
    const { errors, body } = checkContact(form);
    setErrors(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      document.getElementById("contact-" + first)?.focus();
      return;
    }
    const website = new FormData(e.currentTarget).get("website");
    sending.current = true;
    setStatus("submitting");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, website }),
        signal: controller.signal,
      });
      const response = await res.json().catch(() => null);
      if (res.ok && response?.ok === true) {
        setForm(initialState);
        setStatus("success");
      } else if (res.status === 429) {
        setStatus("limited");
      } else if (res.status === 400) {
        setStatus("invalid");
      } else {
        setStatus("unconfirmed");
      }
    } catch {
      setStatus("offline");
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  };

  const disabled = status === "submitting";
  const count = messageText(form.message).length;
  const enough = count >= limits.minMessage;

  return (
    <Column
      overflow="hidden"
      fillWidth
      padding="xl"
      radius="l"
      className={feedback.card}
      horizontal="center"
      align="center"
      background="surface"
      border="neutral-alpha-weak"
      {...flex}
    >
      <Background
        top="0"
        position="absolute"
        mask={{
          x: mailchimp.effects.mask.x,
          y: mailchimp.effects.mask.y,
          radius: mailchimp.effects.mask.radius,
          cursor: mailchimp.effects.mask.cursor,
        }}
        gradient={{
          display: mailchimp.effects.gradient.display,
          opacity: mailchimp.effects.gradient.opacity as OpacityType,
          x: mailchimp.effects.gradient.x,
          y: mailchimp.effects.gradient.y,
          width: mailchimp.effects.gradient.width,
          height: mailchimp.effects.gradient.height,
          tilt: mailchimp.effects.gradient.tilt,
          colorStart: mailchimp.effects.gradient.colorStart,
          colorEnd: mailchimp.effects.gradient.colorEnd,
        }}
        dots={{
          display: mailchimp.effects.dots.display,
          opacity: mailchimp.effects.dots.opacity as OpacityType,
          size: mailchimp.effects.dots.size as SpacingToken,
          color: mailchimp.effects.dots.color,
        }}
        grid={{
          display: mailchimp.effects.grid.display,
          opacity: mailchimp.effects.grid.opacity as OpacityType,
          color: mailchimp.effects.grid.color,
          width: mailchimp.effects.grid.width,
          height: mailchimp.effects.grid.height,
        }}
        lines={{
          display: mailchimp.effects.lines.display,
          opacity: mailchimp.effects.lines.opacity as OpacityType,
          size: mailchimp.effects.lines.size as SpacingToken,
          thickness: mailchimp.effects.lines.thickness,
          angle: mailchimp.effects.lines.angle,
          color: mailchimp.effects.lines.color,
        }}
      />
      <div className={sceneStyles.split + " " + sceneStyles.contact}>
        <Column fillWidth horizontal="center">
          <Heading as="h2" data-reveal="" marginBottom="s" variant="display-strong-xs">
            Let’s chat
          </Heading>
          <Text
            data-reveal="" wrap="balance"
            variant="body-default-l"
            onBackground="neutral-weak"
          >
            Have a question or an idea you’d like to share? I’d love to hear from you.
          </Text>
          <DanielScene scene="contact" />
          <Column data-reveal="" horizontal="center" marginTop="16">
            <a data-spotlight="solid" className={sceneStyles.cvRequest} href={`mailto:${person.email}?subject=CV%20request`}>
              Request my CV <span aria-hidden="true">→</span>
            </a>
          </Column>
        </Column>
        <form
          method="post"
          ref={formRef}
          id="contact"
          data-reveal="" className="contact-form"
          noValidate
          onSubmit={handleSubmit}
          style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: ".5rem" }}
        >
          <div className={feedback.stack}>
            <span className={feedback.live} role="status" aria-atomic="true">
              {disabled ? "Sending your message…" : result?.detail}
            </span>
            <div className={feedback.fields} inert={!!result} aria-busy={disabled}>
              {/* Extensions can insert icons into server-rendered inputs before hydration. */}
              {ready ? (
                <Column fillWidth gap="4">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="contact-trap"
                  />
                  <Input
                    id="contact-name"
                    data-lpignore="true"
                    name="name"
                    label="Name"
                    maxLength={limits.name}
                    disabled={disabled}
                    aria-invalid={Boolean(errors.name)}
                    onBlur={() => checkField("name")}
                    autoComplete="name"
                    value={form.name}
                    required
                    onChange={(e) => update("name", e.target.value)}
                    aria-describedby="contact-name-hint"
                  />
                  <span
                    className="contact-feedback"
                    id="contact-name-hint"
                    data-error={!!errors.name}
                    aria-live="polite"
                  >
                    {errors.name}
                  </span>
                  <Input
                    id="contact-email"
                    data-lpignore="true"
                    name="email"
                    type="email"
                    label="Email"
                    maxLength={limits.email}
                    disabled={disabled}
                    aria-invalid={Boolean(errors.email)}
                    onBlur={() => checkField("email")}
                    autoComplete="email"
                    value={form.email}
                    required
                    onChange={(e) => update("email", e.target.value)}
                    aria-describedby="contact-email-hint"
                  />
                  <span
                    className="contact-feedback"
                    id="contact-email-hint"
                    data-error={!!errors.email}
                    aria-live="polite"
                  >
                    {errors.email}
                  </span>
                  <Textarea
                    id="contact-message"
                    data-lpignore="true"
                    name="message"
                    label="Message"
                    maxLength={limits.message}
                    disabled={disabled}
                    aria-invalid={Boolean(errors.message)}
                    onBlur={() => checkField("message")}
                    value={form.message}
                    required
                    rows={5}
                    onChange={(e: any) => update("message", e.target.value)}
                    aria-describedby="contact-message-hint contact-count"
                  />
                  <div className={feedback.messageMeta}>
                    <span
                      className="contact-feedback"
                      id="contact-message-hint"
                      data-error={!!errors.message}
                      aria-live="polite"
                    >
                      {errors.message || (enough ? "Minimum met · 2 links max" : (
                        <>20 <span className={feedback.fullHint}>characters minimum</span>
                          <span className={feedback.shortHint}>chars min</span> · 2 links max</>
                      ))}
                    </span>
                    <span id="contact-count" className={feedback.count}>
                      {enough ? form.message.length : count}/{enough ? "3,000" : limits.minMessage}
                    </span>
                  </div>
                  <Row height="48" vertical="center" marginTop="12">
                    <Button data-spotlight="solid" type="submit" size="m" fillWidth disabled={disabled}>
                      {disabled ? <span className={feedback.sending}>Sending…</span> : "Send Message"}
                    </Button>
                  </Row>
                </Column>
              ) : (
                <div className={feedback.placeholder} aria-hidden="true" />
              )}
            </div>
            {result && (
              <div className={feedback.result + (status === "success" ? "" : " " + feedback.problem)}>
                <div ref={badge} className={feedback.badge} aria-hidden="true">
                  {status === "success" && (
                    <span className={feedback.confetti}>
                      {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
                    </span>
                  )}
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path pathLength="1" strokeDasharray="1"
                      d={status === "success" ? "M5 16l7 7L27 8" : "M16 6v12M16 25v.1"} />
                  </svg>
                </div>
                <h3 tabIndex={-1} ref={resultTitle}>{result.title}</h3>
                <p>{result.detail}</p>
                <div className={feedback.actions}>
                  <Button data-spotlight={status === "success" ? "solid" : ""} type="button" variant={status === "success" ? "primary" : "secondary"}
                    onClick={returnToForm}>
                    {status === "success" ? "Send another message" : "Edit draft"}
                  </Button>
                  {(status === "offline" || status === "unconfirmed") && (
                    <Button data-spotlight="solid" type="submit">Try again</Button>
                  )}
                </div>
              </div>
            )}
          </div>
          <SmartLink href={`mailto:${person.email}`}>{person.email}</SmartLink>
        </form>
      </div>
    </Column>
  );
}
