# IPXCOM October 20 Homepage Update Plan

## Scope and constraints

Update the existing live IPXCOM website project only. Do not create a copy, staging site, new project, or change DNS. Preserve the dark tactical IPXCOM visual system and existing detail routes. Keep Engineering Library and Case Studies unlinked from public navigation until Phase 2.

## Implementation approach

1. Reconcile the homepage's physical section order and numbering in `client/src/pages/NewHome.tsx`.
2. Preserve IPX-01 Pacific and IPX-02 Oil & Gas, then insert an expanded IPX-03 Venezuela block using the October 20 deck content and a link to the detailed `/ipx-venezuela` profile.
3. Add a new public-ready IPX-04 Data Center Services block covering Supply Chain, Green Buildings, and Power, using the existing Spartan/IPXCOM data-center visual language and video asset. Label the Louisiana concept as proposed and label LEED Gold as a target; do not publish confidential pre-NDA material, disputed land figures, or budget estimates.
4. Renumber and physically reorder the existing downstream sections so Defense is IPX-05, Africa is IPX-06a–d, Lambda is IPX-07, Caspian is IPX-08, Middle East is IPX-09, and India is IPX-10. Reduce Tower Install Services to a concise summary/proof treatment rather than deleting the capability, and consolidate the former large Supply Chain homepage block into the new Data Center Services section.
5. Update the Industries navigation labels to match the public homepage order while leaving underlying detail routes intact. Remove public navigation links for Engineering Library and Case Studies.
6. Add a focused Vitest test for the published homepage source invariants (ordering/numbering and sensitive-copy exclusions), run the full test suite, check the preview at desktop and mobile widths, and save a descriptive Webdev checkpoint.

## Design decisions

### Selected movement: Dark Tactical Operational Briefing

The existing visual language remains authoritative: near-black navy surfaces, electric cyan telemetry accents, Orbitron/Fira Code typography, full-width black section bars, proof strips, and restrained image-led panels. Probability: 0.86.

Alternative considered: Industrial Systems Atlas — dense diagrammatic panels and amber/cyan controls. Probability: 0.07.

Alternative considered: Executive Mission Dossier — higher contrast editorial typography and sparse case-study pacing. Probability: 0.07.

### Core principles

- Make section codes and operational proof immediately scannable.
- Use concise public summaries on the homepage, with deeper pages as the detail path.
- Keep claims defensible: proposed concepts and targets are labeled; confidential and disputed figures stay out.
- Preserve responsive readability and clear escape routes to contact/detail pages.

### Color philosophy

Near-black and deep navy establish a command-room baseline; electric cyan communicates infrastructure signal and navigation; amber is reserved for energy/Venezuela emphasis; green indicates sustainable data-center capability without implying certification.

### Layout paradigm

Full-width mission bars introduce each numbered program, followed by asymmetric editorial panels: evidence and narrative on one side, system capabilities or proof metrics on the other. The new IPX-04 uses a three-pillar architecture (Supply Chain / Green Buildings / Power) rather than another generic feature grid.

### Signature elements

1. IPX-0N telemetry badges and full-width black header bars.
2. Proof strips with compact operational metrics.
3. Technical capability cards with one-line detail links.

### Interaction and animation

Keep interactions restrained: hover color/border transitions under 250ms, existing More Detail accordions, no new heavy motion, and preserve reduced-motion behavior. Data Center cards link to the existing Spartan and contact surfaces.

### Typography and voice

Orbitron carries program headers and section codes; Fira Code carries labels and metadata; readable sans-serif body copy carries the operational narrative. Headlines are direct and field-tested, e.g. “Operational in Venezuela. Since 2017.” and “Power the compute. Control the site.”

### Brand essence

IPXCOM is the operational infrastructure partner for mission-critical systems in remote and hostile environments: field-proven, integrated, accountable.

### Wordmark and signature color

Retain the existing IPXCOM wordmark treatment and electric cyan `#00d9ff` as the ownable signal color.

## Source traceability

Authoritative source was the inherited task `DmvMzKsKUO1apj8NY3c8h4` (“Modify WWW.IPXCOM.COM to match the PowerPoint”), routed back to the attached live project because the new task reported `not_attached`. The full scope was preserved in `/home/ubuntu/upload/pasted_content_f5d0UUkYLHURCflBa3KlJV.txt`. The Data Center concept illustration reuses the existing project asset `pasted_file_KNG1Mh_DataCenterRevisedFinal_fd2cc824.mp4` from the project CDN, already used by the Spartan mock.
