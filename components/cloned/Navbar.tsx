"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { config } from "../../config";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    let frame = 0;
    const animate = (time: number) => {
      instance?.raf(time);
      if (!document.hidden) frame = requestAnimationFrame(animate);
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (instance && !document.hidden) frame = requestAnimationFrame(animate);
    };
    const configure = () => {
      cancelAnimationFrame(frame);
      instance?.destroy();
      instance = null;
      lenis = null;
      if (preference.matches) return;
      instance = new Lenis({
        duration: 1.7,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.7,
        touchMultiplier: 2,
        infinite: false,
      });
      lenis = instance;
      if (!document.querySelector(".main-active")) instance.stop();
      frame = requestAnimationFrame(animate);
    };
    configure();
    const click = (event: Event) => {
      if (!instance) return;
      const link = event.currentTarget as HTMLAnchorElement;
      const selector = link.dataset.href;
      const target = selector
        ? document.querySelector<HTMLElement>(selector)
        : null;
      if (!target) return;
      event.preventDefault();
      instance.scrollTo(target, { offset: -90, duration: 1.2 });
    };
    const resize = () => instance?.resize();
    const links = document.querySelectorAll<HTMLAnchorElement>(
      ".header a[data-href]",
    );
    links.forEach((link) => link.addEventListener("click", click));
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      links.forEach((link) => link.removeEventListener("click", click));
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
      preference.removeEventListener("change", configure);
      instance?.destroy();
      lenis = null;
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="header" aria-label="Main navigation">
        <a
          href="#landingDiv"
          data-href="#landingDiv"
          className="navbar-title"
          data-cursor="disable"
        >
          AMB
        </a>
        <a
          href={`mailto:${config.social.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {config.social.email}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </nav>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
