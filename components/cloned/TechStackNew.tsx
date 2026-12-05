"use client";

import "./styles/TechStackNew.css";
import { resumeSkillGroups } from "@/data/resume";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !reducedMotion)
        void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [reducedMotion]);
  return (
    <section
      className="techstack-new"
      id="skills"
      aria-labelledby="skills-heading"
    >
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          aria-hidden="true"
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2 id="skills-heading">Tech Stack</h2>

        <div className="skill-groups">
          {resumeSkillGroups.map((group, index) => (
            <section
              className="skill-group"
              key={group.category}
              aria-labelledby={"skill-group-" + index}
            >
              <h3 id={"skill-group-" + index}>{group.category}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackNew;
