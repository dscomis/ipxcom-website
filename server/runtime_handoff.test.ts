import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(process.cwd());
// Recovered from Manus (Dec 8, 2026 handoff); built-in Node modules only.
const checker = path.join(projectRoot, "scripts/runtime-check/check_runtime_handoff.cjs");

describe("runtime handoff corrections", () => {
  it("passes the recovered video-language and i18n runtime checks", () => {
    const output = execFileSync(process.execPath, [checker, projectRoot], { encoding: "utf8" });
    expect(output).toContain("PASS saved Chinese initializes Chinese audio without autoplay");
    expect(output).toContain("PASS rapid swaps preserve scene and previously playing state");
    expect(output).toContain("PASS rapid swaps preserve paused state");
    expect(output).not.toContain("FAIL");
  });

  it("uses the namespaced Power detail target and restores qualified product scope", () => {
    const network = readFileSync(path.join(projectRoot, "client/public/live-network.js"), "utf8");
    const power = readFileSync(path.join(projectRoot, "client/public/power/index.html"), "utf8");
    expect(network).toContain("$('power-link')");
    expect(network).not.toContain("$('ipxnet-power-link')");
    const card = (number: string) => {
      const match = power.match(new RegExp(`<article[^>]*>\\s*<span class="power-num">${number}</span>[\\s\\S]*?<\\/article>`));
      expect(match, `Power card ${number} missing`).toBeTruthy();
      return match![0];
    };
    expect(card("01")).toContain("2.5 MW / 5.0 MWh nominal system");
    expect(card("06")).toContain("215 kW · 418 kWh nominal cabinet");
    expect(card("06")).not.toContain("100 kW / 215 kWh nominal cabinet");
    expect(card("08")).toContain("100 kW / 215 kWh nominal outdoor cabinet");
    for (const marker of ["2.5 MW / 5 MWh", "215 kW", "261 kWh", "700–720 W", "SP720M-66H", "20–51 kWh", "14–38 kWh", "5–16 kWh", "5–30 kWh", "5–12 kW", "15–25 kW", "WELLPADS", "TELECOM / VSAT", "DESALINATION / DATA CENTERS", "HOSPITALS", "Final configuration, derating and suitability are confirmed per project"]) {
      expect(power).toContain(marker);
    }
  });
});
