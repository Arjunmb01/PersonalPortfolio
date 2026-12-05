import fs from "node:fs/promises";
import sharp from "sharp";
const names = [
  "arjun_profile.png",
  "medixflow.png",
  "sskhandlooms.png",
  "infinitytech.png",
  "chatify.png",
  "mypic.jpeg",
];
const sizes = {};
for (const name of names) {
  const { width, height } = await sharp(`public/images/${name}`).metadata();
  sizes[`/images/${name}`] = { width, height };
}
await fs.writeFile(
  "data/imageDimensions.ts",
  `// Intrinsic dimensions used to reserve image layout before loading.\nexport const imageDimensions: Record<string, { width: number; height: number }> = ${JSON.stringify(sizes, null, 2)};\n`,
);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b080c"/><circle cx="1050" cy="100" r="260" fill="#241633"/><text x="95" y="290" font-family="Arial,sans-serif" font-size="100" font-weight="700" fill="#eae5ec">Arjun M B</text><text x="100" y="380" font-family="Arial,sans-serif" font-size="44" fill="#c2a4ff">Full Stack Developer</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Generated image dimensions and the missing social preview.");
