"use client";

import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../../config";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
      () => {
        const flex = document.querySelector<HTMLElement>(".work-flex");
        const container =
          document.querySelector<HTMLElement>(".work-container");
        if (!flex || !container) return;
        const distance = () =>
          Math.max(0, flex.scrollWidth - container.clientWidth);
        const tween = gsap.to(flex, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".work-section",
            start: "top top",
            end: () => `+=${Math.max(1, distance())}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            id: "work",
          },
        });
        const focus = (event: FocusEvent) => {
          const card =
            event.target instanceof Element
              ? event.target.closest<HTMLElement>(".work-box")
              : null;
          const trigger = tween.scrollTrigger;
          if (card && trigger)
            trigger.scroll(
              trigger.start + Math.min(distance(), card.offsetLeft),
            );
        };
        flex.addEventListener("focusin", focus);
        ScrollTrigger.refresh();
        return () => {
          flex.removeEventListener("focusin", focus);
        };
      },
    );
    return () => media.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.technologies}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.liveUrl}
              />
            </div>
          ))}
          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all of my projects and creations</p>
              <Link
                href="/myworks"
                className="see-all-btn"
                data-cursor="disable"
              >
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
