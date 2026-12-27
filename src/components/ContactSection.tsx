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
    <section id="contact" className="contact">
      <div className="formHere">
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Enter Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-label="Name"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Enter Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-label="Email"
            />
          </div>
          <div>
            <input
              type="tel"
              placeholder="Enter Your Phone No."
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-label="Phone Number"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              aria-label="Description"
            />
          </div>
          <div className="formSubmitWrap">
            <button type="submit">Send</button>
          </div>
          {submittedMessage && (
            <p className="formFeedback" role="status">
              {submittedMessage}
            </p>
          )}
        </form>
      </div>

      <div className="faviconHere">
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
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={link.name}
            >
              <Image src={link.icon} alt={link.name} width={44} height={44} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
