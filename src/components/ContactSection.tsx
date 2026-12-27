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
    href: "https://www.linkedin.com",
    icon: "/img/linkedin.png",
  },
  {
    name: "GitHub",
    href: "https://github.com/ChhayaPatel47",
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
  const [submittedMessage, setSubmittedMessage] = useState<string>("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setSubmittedMessage("Please enter your name and email.");
      return;
    }

    setSubmittedMessage(
      `Thanks, ${form.name.trim()}! Your message has been recorded.`
    );
    setForm(INITIAL_FORM);
  }

  return (
    <section id="contact" className="resumeSection contactWrap">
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
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-label="Email"
            />
          </div>
          <input
            type="tel"
            placeholder="Phone Number (optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-label="Phone Number"
          />
          <textarea
            rows={3}
            placeholder="Message or Project Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            aria-label="Description"
          />
          <div className="formActions">
            <button type="submit">Send Message</button>
            {submittedMessage && (
              <p className="formFeedback" role="status">
                {submittedMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
