import { PROFILE } from "@/data/resume";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <p className="nameHeader">
        <span className="nameGreeting">Hi, I&apos;m</span> {PROFILE.name}
      </p>
      <p className="heroTagline">{PROFILE.tagline}</p>
      <p className="heroMeta">
        {PROFILE.location} &nbsp;|&nbsp;{" "}
        <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}>
          {PROFILE.phone}
        </a>{" "}
        &nbsp;|&nbsp; <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
      </p>
      <p className="heroBio">{PROFILE.summary}</p>
    </section>
  );
}
