export const filmMeta = {
  title: "The Spartan Buildings Film — 30 Seconds, Field to Finish",
  description:
    "Watch the 30-second Spartan Buildings film: a SIP roof panel set by a certified crew, the envelope it closes, and the power and controls specified with it.",
  runtime: "00:30",
  /** Public origin used for canonical and sharing metadata. */
  origin: "https://www.spartanbuildings.com",
  path: "/film",
  ogImage:
    "/export-assets/external/files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/pkUhAclMBEYwfipz.jpg",
} as const;

export const filmChapters = [
  {
    time: "00:00",
    code: "SP-01",
    title: "Buildings decide how they perform",
    body: "A SIP house at dusk, and the line that frames the whole company. Every later decision in the film is a consequence of it.",
  },
  {
    time: "00:03",
    code: "SP-02",
    title: "One system, three disciplines",
    body: "The envelope, the power and the controls — engineered together and documented together, so a project has one coordinated technical position instead of competing ones.",
  },
  {
    time: "00:08",
    code: "SP-03",
    title: "The SIP envelope, going up",
    body: "Real erection footage from a Spartan site: a telehandler swings a factory-built roof panel over the frame while the crew on the roof guides it home. Panels arrive numbered, insulated and pre-wired.",
  },
  {
    time: "00:13",
    code: "SP-04",
    title: "Generation, storage and conversion",
    body: "Solar modules from 450 W to 720 W, LiFePO4 storage from 5.12 kWh wall units to 2 MWh, and 1500 W wind — supplied from one catalogue and specified as a single system.",
  },
  {
    time: "00:17",
    code: "SP-05",
    title: "Intelligence in the design phase",
    body: "LEED documentation and smart building controls designed in from the start, with the measured results reported as the certification actually requires.",
  },
  {
    time: "00:21",
    code: "SP-06",
    title: "The 48-hour response",
    body: "Send us the site, the load profile and the timeline. You get back a preliminary design, storage sizing and a component BOM within 48 hours.",
  },
  {
    time: "00:24",
    code: "SP-07",
    title: "The close",
    body: "Spartan Buildings. Engineered envelopes. Integrated power. Certified performance.",
  },
] as const;

export const filmSpecs = [
  { label: "Runtime", value: "30 seconds (00:30)" },
  { label: "Picture", value: "1920 × 1080, 30 fps, Rec.709" },
  { label: "Codec", value: "H.264, AAC-LC stereo 48 kHz" },
  { label: "Loudness", value: "−14 LUFS integrated, −1.5 dBTP" },
  { label: "Narration", value: "Neutral American English voiceover" },
  { label: "Footage", value: "Spartan SIP roof-panel erection, shot on site" },
] as const;

export const filmTranscript = [
  { time: "00:00", text: "Buildings decide how they perform." },
  {
    time: "00:03",
    text: "Spartan Buildings engineers the envelope, the power and the controls as one system.",
  },
  {
    time: "00:08",
    text: "Structural insulated panels arrive numbered, insulated, and go up in days.",
  },
  { time: "00:13", text: "Solar, battery and wind, specified together." },
  {
    time: "00:17",
    text: "LEED documentation and smart building controls, designed in from the start.",
  },
  {
    time: "00:21",
    text: "Tell us where and when, and we respond within forty-eight hours.",
  },
  {
    time: "00:24",
    text: "Spartan Buildings. Engineered envelopes. Integrated power. Certified performance.",
  },
] as const;
