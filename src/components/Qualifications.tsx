const ACADEMIC_QUALIFICATIONS = [
  "Secondary School Certificate (SSC), Maharashtra State Board – 2019",
  "Higher Secondary Certificate (HSC), Maharashtra State Board – 2021",
  "Bachelor of Science in Information Technology, Ramniranjan Jhunjhunwala College – 2024",
];

const TECHNICAL_SKILLS = [
  "Core Java",
  "Servlets and JSP",
  "Spring Boot",
  "Large Language Models (LLMs) and Generative AI",
];

export default function Qualifications() {
  return (
    <section id="competencies" className="qualifica">
      <div className="acade">
        <h3>Academic Qualifications</h3>
        <ul>
          {ACADEMIC_QUALIFICATIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="skills">
        <h3>Technical Skills</h3>
        <ul>
          {TECHNICAL_SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
