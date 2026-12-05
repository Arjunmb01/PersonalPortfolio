"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "./Aurora.module.css";

type Fields = "name" | "email" | "message";
type Errors = Partial<Record<Fields, string>>;

export default function ContactForm({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const address = String(values.get("email") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address))
      next.email = "Enter a valid email address.";
    if (!message) next.message = "Write a short message.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
        ?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${address})`);
    setStatus(
      "Your email app will open with a draft. Review it there and send when ready. If it does not open, email me directly using the link alongside.",
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };
  const clear = (field: Fields) => {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus("");
  };
  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={submit}
      noValidate
      aria-label="Contact Arjun"
    >
      <div className={styles.field}>
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="name-error"
          onChange={() => clear("name")}
        />
        <p className={styles.error} id="name-error">
          {errors.name}
        </p>
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-email">Your email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="name@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby="email-error"
          onChange={() => clear("email")}
        />
        <p className={styles.error} id="email-error">
          {errors.email}
        </p>
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={4000}
          placeholder="Tell me about the role or project"
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-error"
          onChange={() => clear("message")}
        />
        <p className={styles.error} id="message-error">
          {errors.message}
        </p>
      </div>
      <button type="submit" className={`${styles.button} ${styles.primary}`}>
        Send message
      </button>
      <p className={styles.note}>
        This opens your email app with the message ready to send to Arjun. No
        message is sent from this website.
      </p>
      <p className={styles.formStatus} role="status">
        {status}
      </p>
    </form>
  );
}
