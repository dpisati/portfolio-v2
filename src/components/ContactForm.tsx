"use client";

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
import { checkContact, limits, type Contact as FormState } from "@/utils/contact";
import { useState } from "react";

interface ContactFormProps extends React.ComponentProps<typeof Column> {}

const initialState: FormState = { name: "", email: "", message: "" };

export function ContactForm({ ...flex }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  function update(key: keyof FormState, value: string) {
    const next = { ...form, [key]: value };
    setForm(next);
    if (errors[key]) setErrors({ ...errors, [key]: checkContact(next).errors[key] });
    setServerMessage("");
  }

  function checkField(key: keyof FormState) {
    setErrors((previous) => ({ ...previous, [key]: checkContact(form).errors[key] }));
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const { errors, body } = checkContact(form);
    setErrors(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      document.getElementById("contact-" + first)?.focus();
      return;
    }
    const website = new FormData(e.currentTarget).get("website");
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, website }),
      });
      if (!res.ok) {
        setStatus("error");
        setServerMessage(
          res.status === 429
            ? "Message limit reached. Please try later."
            : "Couldn’t send. Please try again.",
        );
        return;
      }
      setStatus("success");
      setServerMessage("Thanks! Your message is on its way.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setServerMessage("Couldn’t connect. Please try again.");
    }
  };

  const disabled = status === "submitting";

  return (
    <Column
      overflow="hidden"
      fillWidth
      padding="xl"
      radius="l"
      marginBottom="80"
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
          <Heading data-reveal="" marginBottom="s" variant="display-strong-xs">
            Let’s chat
          </Heading>
          <Text
            data-reveal="" wrap="balance"
            marginBottom="l"
            variant="body-default-l"
            onBackground="neutral-weak"
          >
            Have a question or an idea you’d like to share? I’d love to hear from you.
          </Text>
          <Column data-reveal="" horizontal="center" gap="12" marginBottom="16">
            <SmartLink href={`mailto:${person.email}`}>{person.email}</SmartLink>
            <a className={sceneStyles.cvRequest} href={`mailto:${person.email}?subject=CV%20request`}>
              Request my CV <span aria-hidden="true">→</span>
            </a>
          </Column>
          <DanielScene scene="contact" />
        </Column>
        <form
          data-reveal="" className="contact-form"
          noValidate
          onSubmit={handleSubmit}
          style={{ width: "100%", display: "flex", justifyContent: "center" }}
        >
          <Column fillWidth maxWidth={24} gap="4">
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
              aria-describedby="contact-message-hint"
            />
            <span
              className="contact-feedback"
              id="contact-message-hint"
              data-error={!!errors.message}
              aria-live="polite"
            >
              {errors.message || "20–3,000 characters · 2 links max"}
            </span>
            <Row height="48" vertical="center">
              <Button type="submit" size="m" fillWidth disabled={disabled}>
                {status === "submitting" ? "Sending..." : "Send Message"}
              </Button>
            </Row>
            <span className="contact-feedback" role="status" data-error={status === "error"}>
              {serverMessage}
            </span>
          </Column>
        </form>
      </div>
    </Column>
  );
}
