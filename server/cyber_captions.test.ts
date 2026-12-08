import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pub = new URL("../client/public/", import.meta.url);
const home = readFileSync(new URL("../client/index.html", import.meta.url), "utf8");
const langs = ["en", "es", "ar", "ru", "fr", "zh"];

describe("homepage cyber video subtitles", () => {
  it("ships six aligned subtitle tracks with matching cue timings", () => {
    const timings = (vtt: string) => vtt.match(/\d\d:\d\d:\d\d\.\d{3} --> \d\d:\d\d:\d\d\.\d{3}/g) || [];
    const en = timings(readFileSync(new URL("cyber-captions/ipxcom-cyber-short-en-20261208.vtt", pub), "utf8"));
    expect(en).toHaveLength(11);
    for (const lang of langs) {
      const vtt = readFileSync(new URL(`cyber-captions/ipxcom-cyber-short-${lang}-20261208.vtt`, pub), "utf8");
      expect(vtt.startsWith("WEBVTT")).toBe(true);
      expect(timings(vtt)).toEqual(en);
      expect(home).toContain(`src="/cyber-captions/ipxcom-cyber-short-${lang}-20261208.vtt" srclang="${lang}"`);
    }
    expect(home).toContain('src="/cyber-captions.js');
  });
});
