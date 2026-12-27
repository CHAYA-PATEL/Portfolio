"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { PROFILE } from "@/data/resume";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  description: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  description: "",
};

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/chhaya-patel-307656265/",
    icon: "/img/linkedin.png",
  },
  {
    name: "GitHub",
    href: "https://github.com/CHAYA-PATEL",
    icon: "/img/github.png",
  },
  {
    name: "Gmail",
    href: `mailto:${PROFILE.email}`,
    icon: "/img/gmail.png",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.description.trim()
    ) {
      setSubmittedMessage("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmittedMessage("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            message: form.description.trim(),
            _subject: `New Portfolio Message from ${form.name.trim()}`,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message.");
      }

      setSubmittedMessage(
        `Thanks, ${form.name.trim()}! Your message has been sent.`
      );
      setForm(INITIAL_FORM);
    } catch {
      setSubmittedMessage(
        `Could not send right now. Please email ${PROFILE.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="contactWrap">
      <div className="contactCard">
        <div className="contactInfo">
          <h2 className="sectionTitle">Get in Touch</h2>
          <p className="contactLead">
            Open to software development roles, full-stack projects, and AI
            automation collaborations.
          </p>

          <div className="contactDetails">
            <p>{PROFILE.location}</p>
            <p>
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}>
                {PROFILE.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </p>
          </div>

          <div className="socialLinks">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={link.name}
                title={link.name}
                className="socialBtn"
              >
                <Image
                  src={link.icon}
                  alt={link.name}
                  width={26}
                  height={26}
                />
              </a>
            ))}
          </div>
        </div>

        <form className="contactForm" onSubmit={handleSubmit}>
          <div className="formRow">
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-label="Name"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-label="Email"
              required
            />
          </div>
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-label="Phone Number"
            required
          />
          <textarea
            rows={3}
            placeholder="Message or Project Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            aria-label="Description"
            required
          />
          <div className="formActions">
            {submittedMessage && (
              <p className="formFeedback" role="status">
                {submittedMessage}
              </p>
            )}
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
