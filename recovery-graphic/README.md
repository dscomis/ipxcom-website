# IPXCOM Recovery — Interactive Web Graphic

This package contains only the browser-based **Energy Recovery · Integrated Field Architecture** graphic. It includes its animated HTML/SVG, CSS, JavaScript, fonts, image assets, and preserved source. **No MP4 video files are included.**

Original section: https://www.ipxcom.com/#ipxcom-live-network

## Open the graphic

Extract the complete ZIP, keeping `index.html` beside the `assets` folder. Open `index.html` in a current desktop browser. For the most reliable launch, run this command in the extracted folder:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000/index.html . For a clean diagram-only view, visit http://localhost:8000/index.html?view=diagram .

The native animation, ten recovery capability cards, hover/focus tooltips, selection highlighting, award detail, and SHOW ALL control remain available. Scroll to the diagram to see the animation. Motion respects your browser's reduced-motion setting and pauses when the section or tab is hidden.

## Scope and preservation

The graphic runs without a backend. Included fonts and image assets are local. Links to other IPXCOM pages and documents still require internet access. This is not a full website or server backup. The traffic shown is illustrative, not live operational telemetry.

The standalone export retains the original diagram and animation logic. Export-only adaptations localize assets and external links, remove the standalone body margin, add the optional diagram-only view, and expand the SVG viewBox height from 720 to 940 to reveal lower stations already present in the original code. Existing minor label overlaps are preserved.

The `source` folder preserves the original page/section markup and supporting source. `asset-manifest.json` identifies the source URLs of included assets. No live website changes or publication were performed.
