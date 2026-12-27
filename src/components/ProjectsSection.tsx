import { PROJECTS } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <section id="projects" className="resumeSection">
      <h2 className="sectionTitle">Projects</h2>
      <div className="cardGrid twoCol">
        {PROJECTS.map((project) => (
          <article key={project.name} className="resumeCard">
            <div className="cardHeader">
              <div>
                <h3>{project.name}</h3>
                <p className="cardSub">{project.techStack}</p>
              </div>
              <span className="cardPeriod">{project.period}</span>
            </div>
            <ul className="bulletList">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
