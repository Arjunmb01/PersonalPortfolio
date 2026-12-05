import "./styles/Career.css";
import { resumeExperiences } from "@/data/resume";
const Career = () => (
  <section
    className="career-section section-container"
    aria-labelledby="career-heading"
  >
    <div className="career-container">
      <h2 id="career-heading">
        My career <span>&</span>
        <br /> experience
      </h2>
      <div className="career-info">
        <div className="career-timeline" aria-hidden="true">
          <div className="career-dot" />
        </div>
        {resumeExperiences.map((experience) => (
          <article key={experience.company} className="career-info-box">
            <div className="career-info-in">
              <p className="career-period">{experience.duration}</p>
              <h3>{experience.role}</h3>
              <p className="career-company">{experience.company}</p>
              {experience.location && (
                <p className="career-location">{experience.location}</p>
              )}
            </div>
            <ul className="career-highlights">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
export default Career;
