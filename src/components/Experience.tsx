import { diStories } from "../data/diStories";
import { daesangStories } from "../data/daesangStories";
import { OutcomeStories } from "./OutcomeStories";
import { experiences } from "../data/portfolio";

export function Experience() {
  return (
    <>
    <section id="experience" className="section experience-section">
      <header className="resume-heading">
        <p className="eyebrow">WORK EXPERIENCE</p>
        <h2>경력</h2>
      </header>

      <div className="career-list">
        {experiences.map((experience) => (
          <article className="career-item" key={experience.company}>
            <p className="career-period">{experience.period.replace(/(\d{4}\.\d{2})\.\d{2}/g, "$1").replace("Present", "재직 중")}</p>
            <div>
              <h3>{experience.company} <span>{experience.role}</span></h3>
              <p>{experience.details?.join(" · ") ?? "웹 서비스 QA 대응 및 시스템 오류 분석·수정"}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section id="career-details" className="section career-details-section">
      <header className="resume-heading">
        <p className="eyebrow">PROJECT EXPERIENCE</p>
        <h2>프로젝트</h2>
      </header>
      <div className="experience-list">
        {experiences.filter((experience) => experience.projects?.length).map((experience) => (
          <article className="experience-item" key={experience.company}>
            <aside className="experience-meta">
              <strong>{experience.company}</strong>
              <span className="experience-label">{experience.role}</span>
            </aside>
            <div className="experience-content">
              {!!experience.projects?.length && (
                <div className="case-list">
                  {experience.projects.map((project) => (
                    <section className="case" key={project.title}>
                      <header className="case-header">
                        <div>
                          <h4>{project.title}</h4>
                          <time>{project.period}</time>
                        </div>
                        <p>{project.description}</p>
                      </header>

                      <div className="case-details">
                        <div>
                          <h5>담당 역할</h5>
                          <ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                        <div className="case-outcomes">
                          <h5>성과</h5>
                          <ul>{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                      </div>

                      {project.title === "삼성전자 DI Platform 구축" && <OutcomeStories stories={diStories} projectName="DI PLATFORM" />}
                      {project.title === "삼성 Customer Voyager 구축" && <OutcomeStories />}
                      {project.title === "대상 GenAI 고도화 및 운영" && <OutcomeStories stories={daesangStories} projectName="DAESANG GENAI" />}
                      <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
