import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const here = fileURLToPath(new URL(".", import.meta.url));
const clientRoot = `${here}/../client`;
const publicRoot = `${clientRoot}/public`;
const read = (path: string) => readFileSync(path, "utf8");

// The original homepage content now lives on /infrastructure/; the homepage is the two-path fork.
const root = read(`${publicRoot}/infrastructure/index.html`);
const home = read(`${clientRoot}/index.html`);
const globe = read(`${publicRoot}/globe.js`);
const globeCss = read(`${publicRoot}/globe.css`);
const updateCss = read(`${publicRoot}/update.css`);
const liveNetwork = read(`${publicRoot}/live-network.js`);
const liveNetworkCss = read(`${publicRoot}/live-network.css`);
const i18n = read(`${publicRoot}/i18n.js`);
const robots = read(`${publicRoot}/robots.txt`);
const sitemap = read(`${publicRoot}/sitemap.xml`);
const routes = ["vsat", "network", "solutions", "telecom", "cyber", "infrastructure", "library", "performance", "contact"];

describe("approved IPXCOM globe site", () => {
  it("uses the approved opening banner, versioned assets, and exact contact details", () => {
    expect(root).toContain("<title>Oilfield Telecom, VSAT &amp; SCADA Infrastructure Recovery | IPXCOM</title>");
    expect(root).toContain("248 UN CTBTO Sites installed by IPXCOM with continued maintenance and support for 2026-2027");
    expect(root).toContain("Completing 10th Year");
    expect(root).toContain("tel:+17132999928");
    expect(root).toContain("/styles.css?v=");
    expect(root).toContain("/site.js?v=");
    expect(root).toContain("/update.css?v=global-manpower-flow-20261120");
    expect(root).toContain("/globe.css?v=");
    expect(root).toContain("/globe.js?v=globe-dedup-20261113");
  });

  it("keeps one globe statement pair and preserves the generated controls", () => {
    const statement = "248 UN CTBTO Sites installed by IPXCOM with continued maintenance and support for 2026-2027";
    expect(root.split(statement)).toHaveLength(2);
    expect(root.split("Completing 10th Year")).toHaveLength(2);
    expect(globe).not.toContain("ipx-globe-caption");
    expect(globe).not.toContain(statement);
    expect(globe).not.toContain("Completing 10th Year");
    expect(globe).toContain("ipx-globe-tools");
    expect(globe).toContain("Rotate Earth left");
    expect(globe).toContain("Pause rotation");
    expect(globe).toContain("Keyboard: left and right arrows rotate Earth");
    expect(root).toContain("Orange markers show the locations in IPXCOM’s supplied site data");
  });

  it("contains all eight approved page entry routes", () => {
    for (const route of routes) {
      const html = read(`${publicRoot}/${route}/index.html`);
      expect(html).toContain("713 299 9928");
      expect(html).toContain("/contact/");
    }
  });

  it("adds the Systems Integration reference to the Engineering Library", () => {
    const library = read(`${publicRoot}/library/index.html`);
    expect(library).toContain("Systems Integration Solutions: IPXCOM &amp; Spartan");
    expect(library).toContain('value="Systems Integration"');
    expect(library).toContain("/library/systems-integration-solutions-ipxcom-spartan.docx");
    expect(library).toContain("over 25 years of IT and communications experience");
    expect(read(`${publicRoot}/library/systems-integration-solutions-ipxcom-spartan.docx`)).toBeTruthy();
  });

  it("adds the Past Performance source collection with customer action links", () => {
    const library = read(`${publicRoot}/library/index.html`);
    expect(library).toContain('value="Past Performance"');
    expect(library).toContain('id="document-count">27 documents');
    expect((library.match(/class="document-card"/g) ?? []).length).toBe(27);
    for (const source of [
      "past-performance-about-ipx-present-past.pptx",
      "past-performance-middle-east-global-2001-2026.docx",
      "past-performance-oil-gas-reference.docx",
      "past-performance-client-logo-reference.docx",
      "past-performance-howard-county-icbn-fiber-supply.docx",
      "past-performance-geoscience-reference.pptx",
    ]) {
      expect(library).toContain(`/library/${source}`);
      expect(read(`${publicRoot}/library/${source}`)).toBeTruthy();
    }
    expect(library).toContain('See related performance actions ↗');
    expect(library).toContain('See the oil &amp; gas action path ↗');
    expect(library).toContain('See related telecom delivery context ↗');
    expect(library).toContain('See related solutions ↗');
    expect(library).toContain('Source presentation');
    expect(library).toContain('Case study source');
  });

  it("replaces the AI Defense pages with the SEO-optimized Cyber Security page", () => {
    const page = read(`${publicRoot}/cyber/index.html`);
    expect(page).toContain("<title>AI Cyber Defense, AI Firewall &amp; Ransomware Recovery | IPXCOM</title>");
    expect(page).toContain('name="description"');
    expect(page).toContain('href="https://www.ipxcom.com/cyber/" rel="canonical"');
    expect(page).toContain('"@type": "Service"');
    expect(page).toContain("Block threats. Detect intrusions.");
    expect(page).toContain("Restored clean.");
    expect(page).not.toContain("MULTI-PRONGED");
    expect(page).toContain('href="/contact/"');
    expect(sitemap).toContain("https://www.ipxcom.com/cyber/");
    expect(sitemap).not.toContain("https://www.ipxcom.com/ai-defense/");
    expect(read(`${publicRoot}/_redirects`)).toMatch(/^\/ai-defense\/\s+\/cyber\/\s+301$/m);
    expect(home).toContain('href="/cyber/"');
    expect(root).toContain('href="/cyber/">Cyber Security</a>');
  });

  it("adds the Check Point AI Threat Defense reference to the Engineering Library", () => {
    const library = read(`${publicRoot}/library/index.html`);
    expect(library).toContain('id="document-count">27 documents');
    expect(library).toContain('AI Threat Defense with Check Point');
    expect(library).toContain('data-category="AI &amp; Operational Data"');
    expect(library).toContain('/library/ai-threat-defense-with-check-point.docx');
    expect(library).toContain('See related solutions ↗');
    expect(library).toContain('Discuss a scoped assessment ↗');
    expect(read(`${publicRoot}/library/ai-threat-defense-with-check-point.docx`)).toBeTruthy();
  });
  it("adds the AI-enabled cyber-threat reference with related action links", () => {
    const library = read(`${publicRoot}/library/index.html`);
    expect(library).toContain("Defending Against AI-Enabled Cyber Threats");
    expect(library).toContain('data-category="AI &amp; Operational Data"');
    expect(library).toContain('/library/defending-against-ai-enabled-cyber-threats.docx');
    expect(library).toContain('href="/cyber/">See Cyber Security services ↗</a>');
    expect(library).toContain('href="/solutions/">See related solutions ↗</a>');
    expect(library).toContain('href="/contact/">Discuss a scoped assessment ↗</a>');
    expect(read(`${publicRoot}/library/defending-against-ai-enabled-cyber-threats.docx`)).toBeTruthy();
  });

  it("keeps the globe rotating automatically with fixed-size, no-zoom controls", () => {
    expect(globe).toContain("enableZoom=!1");
    expect(globe).toContain("minDistance");
    expect(globe).toContain("maxDistance");
    expect(globe).toContain("X.rotation.y=(X.rotation.y+.12");
    expect(globe).not.toMatch(/zoom\s*\+/i);
    expect(globe).not.toMatch(/zoom\s*-\s*button/i);
    expect(globeCss).toContain("touch-action: none");
    expect(updateCss).toContain("--ipx-globe-height: 660px");
    expect(updateCss).toContain("--ipx-globe-height: 360px");
  });

  it("provides a persistent accessible multilingual selector with RTL safeguards", () => {
    for (const language of ["English", "Español", "العربية", "Русский", "Français", "中文（简体）"]) {
      expect(i18n).toContain(language);
    }
    expect(i18n).toContain("localStorage.setItem('ipxcom-language'");
    expect(i18n).toContain("document.documentElement.lang");
    expect(i18n).toContain("document.documentElement.dir");
    expect(i18n).toContain("dir: 'rtl'");
    expect(i18n).toContain(".live-network,html[dir=rtl] .hero-image{direction:ltr");
    expect(i18n).toContain("select.addEventListener('change'");
    expect(i18n).toContain("ipx-language-option");
    const pages = [root, ...routes.map((route) => read(`${publicRoot}/${route}/index.html`)), read(`${publicRoot}/about/index.html`), read(`${publicRoot}/oil-gas/index.html`), read(`${publicRoot}/parcel111/index.html`)];
    for (const page of pages) expect(page).toContain('/i18n.js?v=flags-menu-20261120');
  });

  it("translates visible route prose and form controls in every supported language", () => {
    for (const phrase of [
      "Prepare an assessment enquiry",
      "The engineering behind the solutions.",
      "Eleven solutions. One recovery program.",
      "Before recovery teams can coordinate, monitor and operate, they need a dependable communications path.",
      "Recovery teams lack a dependable baseline of damage, asset condition and repair priorities.",
      "Technology alone does not restore an oilfield.",
    ]) expect(i18n).toContain(phrase);
    for (const translated of [
      "Prepare una consulta de evaluación",
      "إعداد استفسار تقييم",
      "Подготовить запрос на оценку",
      "Préparer une demande d’évaluation",
      "Los equipos de recuperación carecen de una base confiable",
      "تفتقر فرق التعافي إلى خط أساس موثوق",
      "Командам восстановления не хватает надёжной исходной картины",
      "Les équipes de rétablissement ne disposent pas d’une base fiable",
    ]) expect(i18n).toContain(translated);
    expect(i18n).toContain("const attrOriginals = new WeakMap()");
    expect(i18n).toContain("a.button[href=\"/contact/\"]");
    expect(i18n).toContain("D[lang]?.[original] || original");
  });

  it("integrates the final click-to-play introduction with six localized videos and caption tracks", () => {
    expect(root).toContain('id="ipxcom-introduction"');
    expect(root).toContain('id="ipxcom-intro-video"');
    expect(root).toContain('controls=""');
    expect(root).toContain('playsinline=""');
    expect(root).toContain('preload="metadata"');
    expect(root).toContain('poster="/media/ipxcom-intro-poster-20261113_ba67df88.jpg"');
    for (const [lang, label] of [["en", "English"], ["es", "Español"], ["ar", "العربية"], ["ru", "Русский"], ["fr", "Français"], ["zh", "中文（简体）"]]) {
      expect(root).toContain(`srclang="${lang}"`);
      expect(root).toContain(`label="${label}"`);
      expect(root).toContain(`/intro/ipxcom-intro-en-${lang}-20261114.vtt`);
    }
    expect(root).toContain('/media/ipxcom-intro-en-20261114_5429427b.mp4');
    expect(root).toContain('/video-intro.js?v=intro-language-menu-20261120');
    expect(root).toContain('/i18n.js?v=flags-menu-20261120');
    expect(root).toContain("Select a language for narration and captions.");
    expect(read(`${publicRoot}/video-intro.js`)).toContain("ipxcom:languagechange");
    expect(read(`${publicRoot}/video-intro.js`)).toContain("toCanonical");
    expect(read(`${publicRoot}/video-intro.js`)).toContain("fromCanonical");
    expect(read(`${publicRoot}/video-intro.js`)).toContain("const MEDIA");
    expect(read(`${publicRoot}/video-intro.js`)).toContain("ipxcom-intro-zh-20261114_d0834b41.mp4");
    expect(updateCss).toContain(".intro-video-section");
    expect(updateCss).toContain(".site-header nav>a.button[aria-current=\"page\"]{color:#07131b}");
    expect((root.match(/kind="captions"/g) || []).length).toBe(6);
    expect(root).toContain('type="video/mp4"');
    expect(root).toContain('href="#vsat"');
    expect(root).toContain('Skip introduction and continue to recovery content');
    expect(root).toContain('intro-language-button');
    expect(root).toContain('aria-controls="ipx-language"');
    expect(root).toContain('>Language');
    expect(read(`${publicRoot}/video-intro.js`)).toContain("ipxcom:open-language-menu");
    expect(read(`${publicRoot}/i18n.js`)).toContain("ipx-language-menu");
    expect(read(`${publicRoot}/i18n.js`)).toContain("🇺🇸");
    expect(updateCss).toContain('.intro-video-actions');
    for (const audio of ["en", "es", "ar", "ru", "fr", "zh"]) {
      for (const caption of ["en", "es", "ar", "ru", "fr", "zh"]) {
        const vttPath = `${publicRoot}/intro/ipxcom-intro-${audio}-${caption}-20261114.vtt`;
        expect(statSync(vttPath).size).toBeGreaterThan(0);
        const vtt = read(vttPath);
        expect(vtt.startsWith("WEBVTT")).toBe(true);
        expect(vtt.match(/-->/g)?.length).toBe(13);
      }
    }
  });

  it("maps every selected audio language to a managed MP4 and six caption languages", () => {
    const runtime = read(`${publicRoot}/video-intro.js`);
    for (const lang of ["en", "es", "ar", "ru", "fr", "zh"]) {
      expect(runtime).toContain(`ipxcom-intro-${lang}-20261114_`);
    }
    expect(runtime).toContain("CANONICAL_TIMELINE");
    expect(runtime).toContain("setCaptionSources");
    expect(runtime).toContain("loadedmetadata");
    expect(runtime).toContain("switchToken");
  });

  it("replaces the legacy VSAT photo and keeps Quick Site Installs as a linked detail branch", () => {
    const vsat = root.indexOf('id="vsat-details"');
    expect(vsat).toBeGreaterThanOrEqual(0);
    expect(root).not.toContain("b4b0879abe-gabon_451e2c66_dee6ea14.webp");
    expect(root).toContain("ipxcom-vsat-field-communications-20261114_38fa7e19.webp");
    expect(root).toContain('href="/vsat/#quick-site-installs"');
    const vsatPage = read("client/public/vsat/index.html");
    expect(vsatPage).toContain("ipxcom-vsat-network-illustration-20261114_86dcfdd8.webp");
    expect(vsatPage).toContain("IPXCOM History is Defined by Fortune 50 Company Installs");
    expect(vsatPage).toContain("Same depicted solutions since 2001 and 2026.");
    for (const label of ["Maritime", "Land mobile", "Aviation", "Emerging connectivity", "Government"]) expect(vsatPage).toContain(`<h3>${label}</h3>`);
    expect(vsatPage).toContain("Fast setup flyaway antenna can be swiftly converted between Ku- and Ka-band");
    expect(updateCss).toContain(".vsat-slide-grid");
    expect(root).toContain("/update.css?v=global-manpower-flow-20261120");
  });

  it("assembles eight material stops and keeps supporting branches on detail routes", () => {
    const stopIds = ["hero", "ipxcom-introduction", "vsat", "vsat-details", "ipxcom-live-network", "problems", "performance", "last-slide"];
    expect(root).not.toContain('class="workflow-stop-nav"');
    expect(root).not.toContain('id="quick-site-installs"');
    expect(root).not.toContain('class="ai-intelligence-section"');
    for (const [index, id] of stopIds.entries()) {
      expect(root).toContain(`id="${id}"`);
      expect(root).toContain(`data-main-stop="${index + 1}"`);
    }
    expect(root).toContain('href="/vsat/#quick-site-installs"');
    expect(root).toContain('href="/solutions/#hybrid-technology-solutions"');
    expect(root).toContain('href="/solutions/#ai-intelligence-maintenance-workflows"');
    const vsatPage = read("client/public/vsat/index.html");
    const solutionsPage = read("client/public/solutions/index.html");
    expect(vsatPage).toContain('id="quick-site-installs"');
    expect(vsatPage).toContain('id="vsat-recovery-transition"');
    expect(solutionsPage).toContain('id="hybrid-technology-solutions"');
    expect(solutionsPage).toContain('id="ai-intelligence-maintenance-workflows"');
  });

  it("applies the workflow presentation refinements without removing workflow numbering", () => {
    expect(root).toContain("Three different challenges.");
    expect(root).toContain("New oilfield<br/>infrastructure.");
    expect(root).toContain("USA · RUSSIA · AFRICA · SOUTH AMERICA · ASIA · AUSTRALIA · EU");
    expect(root).toContain("Hybrid Technology Solutions for assessment, monitoring and repair.");
    expect(root).toContain("restoring production in Venezuela");
    expect(root).toContain("rebuilding damaged infrastructure in the Middle East and Ukraine");
    expect(root).toContain("IPXCOM reports a network of more than 100 engineers");
    expect(root).not.toContain('<span class="solution-number">');
    expect(root).toContain("<div><span>01</span><h3>Assess</h3>");
    expect(read(`${publicRoot}/solutions/index.html`)).toContain("Hybrid Technology Solutions.");
    expect(read(`${publicRoot}/solutions/index.html`)).not.toContain('<span class="solution-number">');
  });

  it("keeps AI Intelligence pipeline material as linked solution detail content", () => {
    const solutionsPage = read("client/public/solutions/index.html");
    expect(root).not.toContain('class="ai-intelligence-section"');
    expect(root).toContain('href="/solutions/#ai-intelligence-maintenance-workflows"');
    expect(solutionsPage).toContain('id="ai-intelligence-maintenance-workflows"');
    for (const phrase of ["IPXCOM AI INTELLIGENCE", "PIPELINE REPAIR &amp; MONITORING", "From first signal to <span>verified repair.</span>", "Screen the corridor", "Localize the source", "Confirm in the field", "Create and assign the work order", "Verify and close", "Estimated gas loss avoided", "does not autonomously control safety-critical equipment"]) expect(solutionsPage).toContain(phrase);
    expect(solutionsPage).toContain("ipxcom-pipeline-corridor-map-20261114_b3d9b783.webp");
    expect(updateCss).toContain(".ai-intelligence-section");
    expect(updateCss).toContain(".ai-slide-gallery");
  });

  it("serves site media from the self-hosted /media/ folder", () => {
    const files = [root, globe, globeCss, updateCss, liveNetwork, liveNetworkCss, ...routes.map((route) => read(`${publicRoot}/${route}/index.html`))];
    for (const file of files) {
      expect(file).not.toMatch(/(?:\/telecom-assets|\/globe-assets)\//);
    }
    expect(root).toContain("/media/");
  });

  it("connects the VSAT parent stop to its detail branch and the recovery overview", () => {
    const vsat = root.indexOf('id="vsat-details"');
    const overview = root.indexOf('id="ipxcom-live-network"');
    // Section order follows the owner's INFRA deck (Dec 6): problems now sits near the top.
    const nextSection = root.indexOf('id="solutions"');
    expect(vsat).toBeGreaterThanOrEqual(0);
    expect(overview).toBeGreaterThan(vsat);
    expect(nextSection).toBeGreaterThan(overview);
    expect(root).toContain('href="/vsat/#quick-site-installs"');
    expect(root).toContain('href="/solutions/#hybrid-technology-solutions"');
    expect(root).toContain('href="/solutions/"');
    for (const route of ["/solutions/", "/library/", "/performance/", "/contact/"]) expect(root).toContain(`href="${route}"`);
    expect(root).toContain('id="ipxnet-title"');
    const vsatPage = read("client/public/vsat/index.html");
    expect(vsatPage).toContain("Connect the field. Restore the operation.");
    expect(vsatPage).toContain('id="vsat-recovery-transition"');
    expect(vsatPage).toContain('href="/solutions/"');
    expect(liveNetwork).toContain("dataset.initialized");
    expect(liveNetwork).toContain("IntersectionObserver");
    expect(liveNetwork).toContain("ipxnet-");
    expect(liveNetworkCss).toContain("#ipxcom-live-network");
  });

  it("adds a lower illustrative LEO-Starlink layer without replacing GEO or terrestrial paths", () => {
    expect(liveNetwork).toContain("TECH.starlink");
    expect(liveNetwork).toContain('class="leo-orbit"');
    expect(liveNetwork).toContain('class="leo-link"');
    expect(liveNetwork).toContain("LEO - STARLINK · ~500 KM");
    expect(liveNetwork).toContain("GEO · 35,786 KM");
    expect(liveNetwork).toContain("ILLUSTRATIVE · NOT TO SCALE");
    expect(liveNetwork).toContain("STARLINK TERMINAL");
    expect(liveNetwork).toContain("Starlink operates across multiple LEO shells");
    expect(liveNetwork).toContain("~480 km");
    expect(liveNetwork).toContain("${leoSat(1028,262,-12)}");
    expect(liveNetwork).toContain("${leoSat(1248,270,11)}");
    expect(liveNetwork).toContain("${starlinkTerminal(1048,568,-8)}");
    expect(liveNetwork).toContain("${starlinkTerminal(1428,568,8)}");
    expect(liveNetwork).toContain("'vsat-hub'");
    expect(liveNetwork).toContain("'vsat-rem'");
    expect(liveNetworkCss).toContain('.leo-orbit');
    expect(liveNetworkCss).toContain('data-focus="starlink"');
  });

  it("removes capability-card and selected-panel sequence prefixes without removing workflow numbers", () => {
    expect(root).not.toContain('<span class="priority-index">01 / 10</span>');
    expect(liveNetwork).not.toContain(" / 10 · IPXCOM Global Manpower");
    expect(liveNetwork).not.toContain("${String(i+1).padStart(2,'0')} / 10");
    expect(liveNetwork).not.toContain("index+' / 10 · ENERGY RECOVERY & RESILIENCE'");
    for (const name of ["Pipeline Repair & Rehabilitation", "Spartan Rapid-Build Facilities", "Resilient Power", "AI Operational Intelligence", "Rapid SCADA Recovery"]) {
      expect(liveNetwork).toContain(`t:'${name}'`);
    }
    expect(root).toContain("01 / REHABILITATE");
    expect(root).toContain("01</span><h3>Assess</h3>");
    expect(root).toContain("ENERGY RECOVERY &amp; RESILIENCE");
    expect(root).toContain('href="/solutions/#hybrid-technology-solutions"');
  });

  it("adds the Global Manpower repair-and-restore continuation without creating a new main stop", () => {
    expect(root).toContain('id="manpower-continuation"');
    expect(root).toContain("Global Manpower is trained to repair and restore sites");
    expect(root).toContain("ONE COORDINATED RECOVERY PROGRAM");
    for (const step of ["Assess", "Stabilize", "Repair", "Reconnect", "Monitor", "Operate"]) {
      expect(root).toContain(`<span>${step}</span>`);
    }
    expect(root).toContain('id="recovery-workflow"');
    expect(updateCss).toContain(".manpower-process");
  });

  it("adds the owner-approved Northrop award block to Global Manpower without changing the catalog interaction", () => {
    expect(root).toContain('id="ipxnet-manpower-award"');
    expect(liveNetwork).toContain("Recognized by Northrop Grumman as <a class=\"manpower-award-document-link\" href=\"/library/systems-integration-solutions-ipxcom-spartan.docx\"");
    expect(liveNetwork).toContain("System Integrator of the Year</a>, selected from a field of 3,000 companies.");
    expect(liveNetwork).toContain("IPXCOM built 248 Sites for the United Nations Nuclear Test Ban Treaty (CTBTO) VSAT, Starlink, 5G, Cisco, UPS Power");
    expect(liveNetwork).toContain("/media/northrop-grumman-system-integrator-award-enhanced-v2_a75ece94.png");
    expect(liveNetwork).toContain("Open award image");
    expect(liveNetwork).toContain("award-lightbox-close");
    expect(liveNetwork).toContain("Return to Global Manpower");
    expect(liveNetwork).toContain("e.key==='Escape'");
    expect(liveNetwork).toContain("closeAwardLightbox()");
    expect(updateCss).toContain(".award-lightbox");
    expect(liveNetwork).toContain("EXPLORE OUR CAPABILITIES");
    expect(liveNetwork).toContain("const manpower = k==='manpower'");
    expect(liveNetwork).toContain("showSolution(locked||'manpower')");
    expect(updateCss).toContain(".manpower-award");
    expect(liveNetwork).not.toContain("/assets/northrop-grumman-system-integrator-award-enhanced-v1.png");
  });

  it("uses the approved split opening slide and rescue continuation", () => {
    expect(root).toContain('class="hero hero-split"');
    expect(root).toContain('<h1><span>Build New Project</span><br/><span>Sites.</span><br/><span>Restore Critical</span><br/><span>Infrastructure.</span><br/>Keep Operations<br/>Running.</h1>');
    expect(root).not.toContain('id="hero-brief-title"');
    expect(root).not.toContain('Rebuild what');
    expect(root).toContain('id="ipxcom-rescue"');
    expect(root).toContain('src="/ipxcom-rescue-aerial-20261119.png"');
    expect(root).toContain('href="/rescue/"');
    expect(root).toContain('IPXCOM to the Rescue.');
    expect(root).toContain('id="ipxcom-site-start"');
    expect(root).toContain('Start with the site.');
    expect(root).toContain('href="/contact/">Request a site assessment');
    expect(root).not.toContain("Supporting oil and gas, military, and Fortune 100 operations in 100 countries—24/7/365.");
    expect(updateCss).toContain(".hero-split");
    expect(updateCss).toContain(".rescue-section");
  });

  it("uses the exact Slide 8 field-technician montage and preserves its delivery link", () => {
    expect(root).toContain('src="/media/slide8-field-technicians_e9eca5f9.png"');
    expect(root).toContain('alt="Field technicians servicing communications systems at desert, mountain, and industrial sites"');
    expect(root).not.toContain('41fd25f10b-field_4ab44f1b_7ab16563.webp');
    expect(root).toContain('Built to work.<br/><span>Supported to last.</span>');
    expect(root).toContain('href="/solutions/#local-workforce-lifecycle-support"');
    expect(updateCss).toContain('slide8-field-technicians');
    expect(root).toContain('update.css?v=global-manpower-flow-20261120');
  });
  it("publishes a crawlable, canonical SEO baseline", () => {
    expect(home).toContain('<link href="https://www.ipxcom.com/" rel="canonical"/>');
    expect(home).toContain("<title>IPXCOM | Critical Infrastructure Recovery &amp; AI Cyber Defense</title>");
    expect(home).toContain('"@type": "VideoObject"');
    expect(root).toContain('rel="canonical"');
    expect(root).toContain('https://www.ipxcom.com/');
    expect(root).toContain('name="robots"');
    expect(root).toContain('index,follow,max-image-preview:large');
    expect(root).toContain('property="og:url"');
    expect(root).toContain('https://www.ipxcom.com/');
    expect(root).toContain('application/ld+json');
    expect(root).toContain('https://www.ipxcom.com/media/b00cf9633f-hero_23add95d_90fdb100.webp');
    expect(root).not.toContain('d2xsxph8kpxj0f.cloudfront.net');
    expect(robots).toContain('Sitemap: https://www.ipxcom.com/sitemap.xml');
    expect(robots).toContain('Disallow: /parcel111/');
    for (const route of routes) {
      expect(read(`${publicRoot}/${route}/index.html`)).toContain('rel="canonical"');
      expect(read(`${publicRoot}/${route}/index.html`)).toContain(`https://www.ipxcom.com/${route}/`);
      expect(sitemap).toContain(`https://www.ipxcom.com/${route}/`);
    }
  });
});
