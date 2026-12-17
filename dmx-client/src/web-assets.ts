import path from "node:path";

// The control page serves these files locally. The editor
// imports the same stylesheet through Bun's HTML bundler.
export const webDir = path.join(process.env.LBE_LIGHTING_RESOURCES ?? import.meta.dir, "web");
const assets = new Set([
  "/icon.png",
  "/brand/identity.css",
  "/brand/SS_001_Light-on-Dark.png",
  "/brand/DMSans.ttf",
  "/brand/SportingGrotesque-Bold.otf",
]);

export function webAsset(pathname: string) {
  if (assets.has(pathname)) return new Response(Bun.file(path.join(webDir, pathname)));
}
