import { lenis } from "../Navbar";

export function initialFX() {
  const main = document.querySelector("main");
  if (!main) return;
  document.body.style.overflowY = "auto";
  main.classList.add("main-active");
  lenis?.start();
  return () => main.classList.remove("main-active");
}
