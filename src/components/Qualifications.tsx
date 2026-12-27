import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from "@/data/resume";

export default function Qualifications() {
  return (
    <section id="competencies" className="qualifica">
      <div className="acade">
        <h3>Education &amp; Certifications</h3>
        <ul className="eduList">
          {EDUCATION.map((item) => (
            <li key={item.degree}>
              <strong>{item.degree}</strong> — {item.details}
            </li>
          ))}
        </ul>
        <h3 className="subHeading">Certifications</h3>
        <ul>
          {CERTIFICATIONS.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </div>
      <div className="skills">
        <h3>Technical Skills</h3>
        <ul className="skillList">
          {SKILL_GROUPS.map((group) => (
            <li key={group.category}>
              <strong>{group.category}:</strong> {group.items.join(", ")}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
