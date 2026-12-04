import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const here = fileURLToPath(new URL('.', import.meta.url));
const homepagePath = `${here}/../client/src/pages/NewHome.tsx`;
const programsPath = `${here}/../client/src/pages/HomePrograms.tsx`;
const indiaPath = `${here}/../client/src/pages/IndiaHome.tsx`;
const pastPerformancePath = `${here}/../client/src/pages/PastPerformance.tsx`;
const appPath = `${here}/../client/src/App.tsx`;
const legacyNavigationPath = `${here}/../client/src/components/Navigation.tsx`;

const homepage = readFileSync(homepagePath, 'utf8');
const programs = readFileSync(programsPath, 'utf8');
const india = readFileSync(indiaPath, 'utf8');
const pastPerformance = readFileSync(pastPerformancePath, 'utf8');
const app = readFileSync(appPath, 'utf8');
const legacyNavigation = readFileSync(legacyNavigationPath, 'utf8');
const homepageRender = homepage.slice(homepage.indexOf('export default function NewHome()'));

describe('IPXCOM homepage structure', () => {
  it('keeps public programs concise and directs historical showcases to Past Performance', () => {
    const markers = [
      '#IPX-01 — NZ NAVY',
      '#IPX-02 — OIL & GAS SERVICES',
      '<VenezuelaProgram />',
      '<DataCenterProgram />',
      '#IPX-05 — NORTHROP GRUMMAN',
      '#IPX-06A — SPACEX FALCON 9',
      '#IPX-06B — LAGOS STATE',
      '#IPX-10 — IPX INDIA',
    ];

    const positions = markers.map((marker) => homepageRender.indexOf(marker));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));

    ['ipx-06c', 'ipx-06d', 'ipx-07', 'ipx-08', 'ipx-09'].forEach((anchor) => {
      expect(homepageRender).not.toContain(`id="${anchor}"`);
    });
    expect(homepageRender).toContain('/india#artificial-intelligence');
  });

  it('keeps the Data Center and Venezuela public scope concise and defensible', () => {
    expect(programs).toContain('IPX-03');
    expect(programs).toContain('IPX-04');
    expect(programs).toContain('Supply Chain');
    expect(programs).toContain('Green Buildings');
    expect(programs).toContain('Power');
    expect(programs).toContain('Proposed Louisiana development');
    expect(programs).toContain('LEED Gold target — not certification');
    expect(programs).toContain('Confidential site assessment');
    expect(programs).toContain('three-person local support team');
    expect(programs).not.toContain('acre');
    expect(programs).not.toContain('$20B');
    expect(programs).not.toContain('pre-NDA');
  });

  it('gives historical showcases stable Past Performance anchors and makes responsible AI explicit', () => {
    ['shell-vivo', 'african-development-bank', 'lambda-energy', 'caspian', 'middle-east'].forEach((anchor) => {
      expect(pastPerformance).toContain(`anchor: "${anchor}"`);
      expect(pastPerformance).toContain('id={card.anchor}');
    });
    expect(india).toContain('Responsible AI delivery principles');
    expect(india).toContain('Humans stay accountable');
    expect(india).toContain('Security by design');
  });

  it('does not expose removed anchors in public navigation', () => {
    expect(homepage).not.toContain('engineering-library');
    expect(homepage).not.toContain('EngLibLink');
    expect(app).not.toContain("label: 'Engineering Library'");
    expect(app).not.toContain("label: 'Case Studies'");
    expect(legacyNavigation).not.toContain('Case Studies');
    expect(legacyNavigation).not.toContain('engineering-library');
    expect(app).toContain("label: '04 — Data Center Services'");
    ['ipx-06c', 'ipx-06d', 'ipx-07', 'ipx-08', 'ipx-09'].forEach((anchor) => {
      expect(app).not.toContain(`/#${anchor}`);
    });
  });
});
