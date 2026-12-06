import { resumeExperiences } from "@/data/resume";
import { GlowCard, Reveal } from "./Interactions";
import styles from "./Aurora.module.css";

export default function Journey() {
  return (
    <section
      className={`${styles.section} ${styles.wrap} ${styles.journeySection}`}
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className={styles.journeyLayout}>
        <Reveal className={styles.journeyIntro}>
          <p className={styles.journeyEyebrow}>Experience &amp; education</p>
          <h2 id="journey-title">
            My <span className={styles.gradient}>journey</span>
          </h2>
          <p className={styles.journeyDescription}>
            Experience, projects, and learning. Newest first.
          </p>
          <a
            className={styles.journeyResume}
            href="/Arjun_MB_Resume.pdf"
            download
          >
            Download resume
          </a>
        </Reveal>

        <ol className={styles.journeyList} role="list">
          {resumeExperiences.map((experience, index) => (
            <li className={styles.journeyStep} key={experience.company}>
              <Reveal>
                <GlowCard className={`${styles.glass} ${styles.journeyCard}`}>
                  <article aria-labelledby={`journey-entry-${index}`}>
                    <header className={styles.journeyCardHeader}>
                      <div className={styles.journeyRole}>
                        {index === 0 && (
                          <span className={styles.journeyLatest}>
                            Most recent
                          </span>
                        )}
                        <h3 id={`journey-entry-${index}`}>
                          {experience.company}
                        </h3>
                        <p>{experience.role}</p>
                        {experience.location && (
                          <p className={styles.journeyLocation}>
                            {experience.location}
                          </p>
                        )}
                      </div>
                      <p className={styles.journeyDate}>
                        {experience.duration}
                      </p>
                    </header>

                    <details
                      className={styles.journeyDetails}
                      open={index === 0}
                    >
                      <summary>
                        <span>Contributions</span>
                        <span className={styles.journeyDetailCount}>
                          {experience.highlights.length}{" "}
                          {experience.highlights.length === 1
                            ? "highlight"
                            : "highlights"}
                        </span>
                      </summary>
                      <ul className={styles.highlights}>
                        {experience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </details>
                  </article>
                </GlowCard>
              </Reveal>
            </li>
          ))}
          <li className={styles.journeyStep}>
            <Reveal>
              <GlowCard
                className={`${styles.glass} ${styles.journeyCard} ${styles.journeyEducation}`}
              >
                <article aria-labelledby="journey-education">
                  <header className={styles.journeyCardHeader}>
                    <div className={styles.journeyRole}>
                      <span className={styles.journeyEducationLabel}>
                        Education
                      </span>
                      <h3 id="journey-education">
                        B.Tech in Instrumentation and Control Engineering
                      </h3>
                      <p>
                        S.N.M Institute of Management and Technology, Kerala
                      </p>
                    </div>
                    <p className={styles.journeyDate}>2016–2020</p>
                  </header>
                </article>
              </GlowCard>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
