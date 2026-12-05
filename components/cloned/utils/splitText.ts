import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextSplitter } from "@/utils/textSplitter";

gsap.registerPlugin(ScrollTrigger);

export default function setSplitText() {
  const splits: TextSplitter[] = [];
  const context = gsap.context(() => {
    for (const element of document.querySelectorAll<HTMLElement>(
      ".para,.title",
    )) {
      const title = element.classList.contains("title");
      const split = new TextSplitter(element, {
        type: title ? "chars" : "words",
      });
      splits.push(split);
      gsap.fromTo(
        title ? split.chars : split.words,
        { autoAlpha: 0, y: 80, ...(title ? { rotate: 10 } : {}) },
        {
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          duration: title ? 0.8 : 1,
          stagger: title ? 0.03 : 0.02,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element.parentElement?.parentElement,
            toggleActions: "play pause resume reverse",
            start: window.innerWidth <= 1024 ? "top 60%" : "20% 60%",
          },
        },
      );
    }
  });
  return () => {
    context.revert();
    splits.forEach((split) => split.revert());
  };
}
