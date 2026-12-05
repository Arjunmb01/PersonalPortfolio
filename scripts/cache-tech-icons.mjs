import fs from "node:fs/promises";
const file = "components/cloned/TechStackNew.tsx";
let source = await fs.readFile(file, "utf8");
const entries = [...source.matchAll(/name: "([^"]+)", icon: "(https:[^"]+)"/g)];
let fallbackCount = 0;
await Promise.all(
  entries.map(async ([, name, url], index) => {
    const path = `/icons/tech-${index}.svg`;
    let svg;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error("Icon unavailable");
      svg = await response.text();
      if (!svg.includes("<svg")) throw new Error("Invalid icon");
    } catch {
      fallbackCount++;
      const label = name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64"><text x="48" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${name.length > 8 ? 12 : 20}" fill="#c2a4ff">${label}</text></svg>`;
    }
    await fs.writeFile(`public${path}`, svg);
    source = source.replace(`icon: "${url}"`, `icon: "${path}"`);
  }),
);
await fs.writeFile(file, source);
console.log(
  `Cached ${entries.length} icons locally; ${fallbackCount} use a text fallback.`,
);
