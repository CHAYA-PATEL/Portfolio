import { EXPERIENCES } from "@/data/resume";

export default function ExperienceSection() {
  return (
    <section id="experience" className="resumeSection">
      <h2 className="sectionTitle">Work Experience</h2>
      <div className="cardGrid">
        {EXPERIENCES.map((exp) => (
          <article key={`${exp.company}-${exp.period}`} className="resumeCard">
            <div className="cardHeader">
              <div>
                <h3>
                  {exp.role} — {exp.company}
                </h3>
                <p className="cardSub">{exp.location}</p>
              </div>
              <span className="cardPeriod">{exp.period}</span>
            </div>
            <ul className="bulletList">
              {exp.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
