import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("../client/public/cyber/index.html", import.meta.url), "utf8");
const home = readFileSync(new URL("../client/index.html", import.meta.url), "utf8");

describe("Cyber Security page", () => {
  it("keeps the six AI Cyber topic panels and the shared site chrome", () => {
    for (const id of ["cyber", "identity", "hitl", "logging", "redteam", "governance"]) {
      expect(page).toContain(`id="p-${id}"`);
    }
    expect(page).toContain("713 299 9928");
    expect(page).toContain('href="https://www.ipxcom.com/cyber/" rel="canonical"');
    expect(page.match(/<h1[ >]/g)).toHaveLength(1);
  });

  it("carries the credentials and leaves out third-party material", () => {
    expect(page).toContain("Certified Data Professional (CDP)");
    expect(page).toContain("Maryland Board for Professional Engineers");
    expect(page).not.toMatch(/KIPIO|Reco's|MULTI-PRONGED/);
  });
});

describe("homepage fork", () => {
  it("offers both paths with their videos", () => {
    expect(home).toContain('id="ipxcom-intro-video"');
    expect(home).toContain('id="ipxcom-cyber-video"');
    expect(home).toContain('href="/infrastructure/"');
    expect(home).toContain('href="/cyber/"');
    expect(home.match(/<h1[ >]/g)).toHaveLength(1);
  });
});
