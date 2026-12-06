import Link from "next/link";
import { resumeExperiences, resumeSkillGroups } from "@/data/resume";
import { config } from "@/config";
import NetworkCanvas from "./NetworkCanvas";
import { CountUp, GlowCard, Reveal, Typewriter } from "./Interactions";
import ContactForm from "./ContactForm";
import ProjectWindow from "./ProjectWindow";
import { caseStudies, heroPhrases, identity, stats } from "./content";
import styles from "./Aurora.module.css";
import { headingFont, bodyFont } from "./fonts";

const resumeLink = "/Arjun_MB_Resume.pdf";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.wrap}>
        <a
          className={`${styles.logo} ${styles.gradient}`}
          href="#home"
          aria-label={`${identity.name}, home`}
        >
          {identity.name}
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className={`${styles.button} ${styles.primary}`} href="#contact">
          Contact
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <>
      <section className={styles.hero} id="home" aria-labelledby="hero-title">
        <div className={styles.wrap}>
          <p className={styles.availability}>
            <span aria-hidden="true" />
            {identity.role} · {identity.location}
          </p>
          <h1 id="hero-title">
            Hi, I&apos;m{" "}
            <span className={styles.gradient}>{identity.firstName}</span>.
          </h1>
          <Typewriter phrases={heroPhrases} className={styles.typewriter} />
          <p className={styles.lead}>{identity.intro}</p>
          <div className={styles.buttons}>
            <a className={`${styles.button} ${styles.primary}`} href="#work">
              See my work
            </a>
            <a className={styles.button} href={identity.github}>
              GitHub
            </a>
            <a className={styles.button} href={identity.linkedin}>
              LinkedIn
            </a>
            <a className={styles.button} href={resumeLink} download>
              Download resume
            </a>
          </div>
        </div>
      </section>
      <div
        className={`${styles.wrap} ${styles.stats}`}
        aria-label="Selected results"
      >
        {stats.map((stat) => (
          <GlowCard
            key={stat.label}
            className={`${styles.glass} ${styles.stat}`}
          >
            <strong>
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                className={styles.gradient}
              />
            </strong>
            <span>{stat.label}</span>
          </GlowCard>
        ))}
      </div>
    </>
  );
}

function Projects() {
  return (
    <section
      className={`${styles.section} ${styles.wrap}`}
      id="work"
      aria-labelledby="work-title"
    >
      <Reveal>
        <h2 id="work-title">
          Projects that <span className={styles.gradient}>ship</span>
        </h2>
        <p className={styles.sub}>
          Production APIs, responsive interfaces, and full-stack products. The
          windows below are illustrative, not live screens.
        </p>
      </Reveal>
      <div className={styles.cases}>
        {caseStudies.map((project) => (
          <Reveal className={styles.caseReveal} key={project.title}>
            <article className={styles.case}>
              <ProjectWindow
                kind={project.kind}
                title={project.title}
                image={project.image}
              />
              <div className={styles.caseCopy}>
                <h3>{project.title}</h3>
                <p className={styles.context}>{project.context}</p>
                <p className={styles.description}>{project.description}</p>
                {project.metrics.length > 0 && (
                  <dl className={styles.metrics}>
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd className={styles.gradient}>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul
                  className={styles.tags}
                  aria-label={`${project.title} technologies`}
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className={styles.projectLinks}>
                  <a
                    href={project.github}
                    aria-label={`${project.title}: view my GitHub`}
                  >
                    View my GitHub
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      aria-label={`Visit ${project.title}`}
                    >
                      Visit website
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className={styles.moreLinks}>
        <Link href="/myworks" className={styles.button}>
          See all works
        </Link>
        <Link href="/play" className={styles.button}>
          Play with me
        </Link>
      </div>
    </section>
  );
}

function Skills() {
  const rows = [
    resumeSkillGroups
      .filter((group) =>
        ["Frontend", "Backend & APIs"].includes(group.category),
      )
      .flatMap((group) => group.skills),
    resumeSkillGroups
      .filter((group) =>
        ["Databases", "Testing & Engineering"].includes(group.category),
      )
      .flatMap((group) => group.skills),
    resumeSkillGroups
      .filter((group) =>
        ["Cloud & Delivery", "AI Knowledge & Tools"].includes(group.category),
      )
      .flatMap((group) => group.skills),
  ];
  return (
    <section
      className={`${styles.section} ${styles.skills}`}
      id="skills"
      aria-labelledby="skills-title"
    >
      <Reveal className={styles.wrap}>
        <h2 id="skills-title">
          The <span className={styles.gradient}>toolbox</span>
        </h2>
        <p className={styles.sub}>
          Frontend engineering, backend systems, databases, and the tools that
          bring them together.
        </p>
      </Reveal>
      <div className={styles.marquees}>
        {rows.map((row, index) => (
          <div
            className={styles.marquee}
            key={index}
            tabIndex={0}
            role="region"
            aria-label={`Skills: ${index === 0 ? "frontend and backend" : index === 1 ? "databases and testing" : "cloud and AI"}. Focus to pause.`}
          >
            <div className={styles.marqueeTrack}>
              <ul>
                {row.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <ul aria-hidden="true">
                {row.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className={`${styles.wrap} ${styles.supporting}`}>
        Supporting skills: React, Next.js, Tailwind CSS, Redux Toolkit, TanStack
        Query, GSAP, and Framer Motion.
      </p>
    </section>
  );
}

function Journey() {
  return (
    <section
      className={`${styles.section} ${styles.wrap}`}
      id="journey"
      aria-labelledby="journey-title"
    >
      <Reveal>
        <h2 id="journey-title">
          My <span className={styles.gradient}>journey</span>
        </h2>
        <p className={styles.sub}>
          Experience, projects, and learning. Newest first.
        </p>
      </Reveal>
      <ol className={styles.timeline}>
        {resumeExperiences.map((experience) => (
          <li key={experience.company}>
            <Reveal>
              <GlowCard className={`${styles.glass} ${styles.event}`}>
                <p className={styles.period}>{experience.duration}</p>
                <h3>{experience.role}</h3>
                <p className={styles.company}>
                  {experience.company}
                  {experience.location ? ` · ${experience.location}` : ""}
                </p>
                <ul className={styles.highlights}>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          </li>
        ))}
        <li>
          <Reveal>
            <GlowCard className={`${styles.glass} ${styles.event}`}>
              <p className={styles.period}>2016–2020</p>
              <h3>B.Tech in Instrumentation and Control Engineering</h3>
              <p className={styles.company}>
                S.N.M Institute of Management and Technology, Kerala
              </p>
            </GlowCard>
          </Reveal>
        </li>
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section
      className={`${styles.section} ${styles.contact}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.wrap}>
        <Reveal>
          <h2 id="contact-title">
            Let&apos;s build something{" "}
            <span className={styles.gradient}>reliable</span>
          </h2>
        </Reveal>
        <div className={styles.contactGrid}>
          <ContactForm email={identity.email} />
          <div className={styles.contactCards}>
            <GlowCard className={`${styles.glass} ${styles.resumeCard}`}>
              <h3>Resume</h3>
              <p>My experience, projects, and skills in PDF format.</p>
              <a
                className={`${styles.button} ${styles.primary}`}
                href={resumeLink}
                download
              >
                Download resume
              </a>
            </GlowCard>
            <GlowCard className={`${styles.glass} ${styles.contactCard}`}>
              <h3>Email</h3>
              <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </GlowCard>
            <GlowCard className={`${styles.glass} ${styles.contactCard}`}>
              <h3>Phone</h3>
              <a href={`tel:${identity.phone}`}>{identity.phone}</a>
            </GlowCard>
            <GlowCard className={`${styles.glass} ${styles.contactCard}`}>
              <h3>Elsewhere</h3>
              <div className={styles.socialLinks}>
                <a href={identity.github}>GitHub</a>
                <a href={identity.linkedin}>LinkedIn</a>
                <a href={config.contact.twitter}>Twitter</a>
                <a href={config.contact.facebook}>Facebook</a>
                <a href={config.contact.instagram}>Instagram</a>
              </div>
              <p>{identity.location}</p>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AuroraPortfolio() {
  return (
    <div
      className={`${styles.page} ${headingFont.variable} ${bodyFont.variable}`}
      data-aurora-page
    >
      <div className={styles.ambient} aria-hidden="true">
        <NetworkCanvas className={styles.canvas} fullPage />
      </div>
      <a className={styles.skip} href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <footer className={styles.footer}>
        Designed and developed by {identity.name}
      </footer>
    </div>
  );
}
