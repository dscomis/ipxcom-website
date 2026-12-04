import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("../client/public/ai-defense/ai-cyber/index.html", import.meta.url), "utf8");

describe("AI Cyber page", () => {
  it("has all six topic panels and the shared site chrome", () => {
    for (const id of ["cyber", "identity", "hitl", "logging", "redteam", "governance"]) {
      expect(page).toContain(`id="p-${id}"`);
    }
    expect(page).toContain("713 299 9928");
    expect(page).toContain("/contact/");
    expect(page).toContain('href="https://www.ipxcom.com/ai-defense/ai-cyber/" rel="canonical"');
  });

  it("does not name the deck's third-party vendors", () => {
    expect(page).not.toMatch(/KIPIO|Reco's/);
  });
});
