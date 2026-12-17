import { expect, test } from "bun:test";
import { webAsset } from "../src/web-assets";

test("the control page can load the entire brand stylesheet offline", async () => {
  const stylesheet = new URL("http://localhost/brand/identity.css");
  const css = await webAsset(stylesheet.pathname)!.text();
  const files = new Set(["/icon.png"]);
  for (const [, , ref] of css.matchAll(/url\((["'])(.*?)\1\)/g)) {
    if (!ref || ref.startsWith("data:")) continue;
    const url = new URL(ref, stylesheet);
    expect(url.origin).toBe(stylesheet.origin);
    files.add(url.pathname);
  }
  expect(files).toContain("/brand/SS_001_Light-on-Dark.png");
  expect(files).toContain("/brand/DMSans.ttf");
  expect(files).toContain("/brand/SportingGrotesque-Bold.otf");
  for (const file of files) {
    const response = webAsset(file);
    expect(response).toBeDefined();
    expect((await response!.arrayBuffer()).byteLength).toBeGreaterThan(0);
  }
});

test("the static file handler only exposes public assets", () => {
  expect(webAsset("/brand/../index.html")).toBeUndefined();
  expect(webAsset("/api/status")).toBeUndefined();
  expect(webAsset("/brand/private.txt")).toBeUndefined();
});
