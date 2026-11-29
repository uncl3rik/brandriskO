import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve("next/package.json"));
const sharp = nextRequire("sharp");
const root = new URL("../", import.meta.url);
const target = (path) => fileURLToPath(new URL(path, root));
const source = await readFile(target("public/brandrisk-logo-mork-original.png"));
const background = "#1c1917";

// Keep the supplied artwork intact; only trim empty space and scale it for web assets.
const metadata = await sharp(source).metadata();
if (metadata.width !== 2220 || metadata.height !== 816) {
  throw new Error("The supplied logo has changed. Review the artwork bounds before generating assets.");
}
const logo = await sharp(source).extract({ left: 320, top: 252, width: 1623, height: 324 }).png().toBuffer();
const mark = await sharp(source).extract({ left: 320, top: 252, width: 240, height: 324 }).png().toBuffer();
await writeFile(target("public/brandrisk-logo-mork.png"), logo);
await writeFile(target("public/brandrisk-mark.png"), mark);

// A colour-only SVG filter adapts the supplied artwork to the light header.
// It maps the original background to warm white, the white lettering to forest
// green and keeps the orange unchanged. Edges follow the same affine transform.
const original = [[28, 25], [250, 248], [234, 88]];
const lightColours = [[255, 254, 251], [33, 59, 47], [234, 88, 12]];
const [[r0, g0], [r1, g1], [r2, g2]] = original;
const determinant = (r1 - r0) * (g2 - g0) - (r2 - r0) * (g1 - g0);
const rows = [0, 1, 2].map((channel) => {
  const [base, text, orange] = lightColours.map((colour) => colour[channel]);
  const r = ((text - base) * (g2 - g0) - (orange - base) * (g1 - g0)) / determinant;
  const g = ((r1 - r0) * (orange - base) - (r2 - r0) * (text - base)) / determinant;
  return [r, g, 0, 0, (base - r * r0 - g * g0) / 255].map((value) => value.toFixed(8)).join(" ");
});
const lightLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="1623" height="324" viewBox="0 0 1623 324"><defs><filter id="light-brand" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${rows.join(" ")} 0 0 0 1 0"/></filter></defs><image width="1623" height="324" href="data:image/png;base64,${logo.toString("base64")}" filter="url(#light-brand)"/></svg>`;
await writeFile(target("public/brandrisk-logo-ljus.svg"), lightLogo);

async function icon(size) {
  const height = Math.round(size * .76);
  const symbol = await sharp(mark).resize({ height }).png().toBuffer();
  const symbolMetadata = await sharp(symbol).metadata();
  return sharp({ create: { width: size, height: size, channels: 3, background } })
    .composite([{ input: symbol, left: Math.round((size - symbolMetadata.width) / 2), top: Math.round((size - height) / 2) }])
    .png().toBuffer();
}

for (const [size, paths] of [
  [32, ["src/app/icon.png", "public/favicon-32.png"]],
  [180, ["src/app/apple-icon.png", "public/apple-touch-icon.png"]],
  [192, ["public/icon-192.png"]],
  [512, ["public/icon-512.png", "public/brandrisk-appikon-512.png"]],
]) {
  const buffer = await icon(size);
  for (const path of paths) await writeFile(target(path), buffer);
}

// ICO containers accept PNG entries, retaining sharp edges at each native size.
const sizes = [16, 32, 48, 256];
const images = [];
for (const size of sizes) images.push(await icon(size));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
for (let index = 0; index < sizes.length; index++) {
  const entry = 6 + index * 16;
  header[entry] = sizes[index] === 256 ? 0 : sizes[index];
  header[entry + 1] = header[entry];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
}
await writeFile(target("src/app/favicon.ico"), Buffer.concat([header, ...images]));

const shareLogo = await sharp(logo).resize({ width: 960 }).png().toBuffer();
const caption = Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><text x="600" y="446" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" fill="#c8bdb3">Innan du eldar.</text></svg>');
await sharp({ create: { width: 1200, height: 630, channels: 3, background } })
  .composite([{ input: shareLogo, left: 120, top: 190 }, { input: caption }])
  .png().toFile(target("public/og.png"));

console.log("Prepared logo, app icons, favicon and sharing image from the supplied BrandRisk artwork.");
