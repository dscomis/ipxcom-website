(() => {
  const video = document.querySelector('#ipxcom-intro-video');
  if (!video) return;
  const source = video.querySelector('source[type="video/mp4"]');
  const trackEls = [...video.querySelectorAll('track[kind="captions"]')];
  const languageButton = document.querySelector('.intro-language-button');
  const CANONICAL_TIMELINE = [0.0, 2.86, 8.9, 12.1, 15.928, 20.018, 22.788, 27.333, 32.033, 35.748, 42.425, 46.025, 53.83, 58.771333];
  const MEDIA = {'en': {'src': '/media/ipxcom-intro-en-20261114_5429427b.mp4', 'duration': 55.266667, 'timeline': [0.0, 2.1, 7.18, 10.42, 13.98, 17.64, 20.48, 24.64, 28.9, 32.52, 39.44, 42.96, 51.02, 55.25], 'captions': {'en': '/intro/ipxcom-intro-en-en-20261114.vtt', 'es': '/intro/ipxcom-intro-en-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-en-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-en-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-en-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-en-zh-20261114.vtt'}}, 'es': {'src': '/media/ipxcom-intro-es-20261114_a8739011.mp4', 'duration': 69.37, 'timeline': [0.0, 2.7, 9.26, 13.42, 18.4, 22.88, 26.28, 31.82, 37.56, 42.68, 49.44, 54.5, 64.68, 69.37], 'captions': {'en': '/intro/ipxcom-intro-es-en-20261114.vtt', 'es': '/intro/ipxcom-intro-es-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-es-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-es-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-es-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-es-zh-20261114.vtt'}}, 'ar': {'src': '/media/ipxcom-intro-ar-20261114_43913925.mp4', 'duration': 83.73, 'timeline': [0.0, 2.92, 9.28, 14.82, 19.76, 26.94, 31.88, 39.76, 45.56, 49.84, 59.62, 65.56, 78.42, 83.73], 'captions': {'en': '/intro/ipxcom-intro-ar-en-20261114.vtt', 'es': '/intro/ipxcom-intro-ar-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-ar-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-ar-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-ar-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-ar-zh-20261114.vtt'}}, 'ru': {'src': '/media/ipxcom-intro-ru-20261114_52f7ca2e.mp4', 'duration': 70.21, 'timeline': [0.0, 2.58, 8.22, 12.98, 17.9, 22.96, 27.32, 32.9, 38.32, 43.4, 51.08, 54.8, 65.14, 70.21], 'captions': {'en': '/intro/ipxcom-intro-ru-en-20261114.vtt', 'es': '/intro/ipxcom-intro-ru-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-ru-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-ru-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-ru-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-ru-zh-20261114.vtt'}}, 'fr': {'src': '/media/ipxcom-intro-fr-20261114_18977b50.mp4', 'duration': 62.41, 'timeline': [0.0, 2.18, 8.06, 12.4, 17.26, 21.82, 25.12, 29.64, 34.42, 38.16, 45.3, 49.28, 58.14, 62.41], 'captions': {'en': '/intro/ipxcom-intro-fr-en-20261114.vtt', 'es': '/intro/ipxcom-intro-fr-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-fr-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-fr-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-fr-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-fr-zh-20261114.vtt'}}, 'zh': {'src': '/media/ipxcom-intro-zh-20261114_d0834b41.mp4', 'duration': 57.61, 'timeline': [0.0, 2.8, 7.88, 11.72, 14.86, 18.96, 21.58, 26.32, 30.64, 34.1, 40.86, 44.7, 52.68, 57.61], 'captions': {'en': '/intro/ipxcom-intro-zh-en-20261114.vtt', 'es': '/intro/ipxcom-intro-zh-es-20261114.vtt', 'ar': '/intro/ipxcom-intro-zh-ar-20261114.vtt', 'ru': '/intro/ipxcom-intro-zh-ru-20261114.vtt', 'fr': '/intro/ipxcom-intro-zh-fr-20261114.vtt', 'zh': '/intro/ipxcom-intro-zh-zh-20261114.vtt'}}};
  const LANGS = Object.keys(MEDIA);
  let audioLang = 'en';
  let switchToken = 0;
  let pendingSnapshot = null;

  languageButton?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('ipxcom:open-language-menu', { detail: { anchor: languageButton } }));
  });

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const segmentFor = (timeline, time) => {
    const last = timeline.length - 1;
    if (time <= timeline[0]) return 0;
    for (let i = 0; i < last; i += 1) if (time <= timeline[i + 1]) return i;
    return last - 1;
  };
  const toCanonical = (lang, time) => {
    const timeline = MEDIA[lang].timeline;
    const i = segmentFor(timeline, time);
    const span = timeline[i + 1] - timeline[i] || 1;
    const t = clamp((time - timeline[i]) / span, 0, 1);
    return CANONICAL_TIMELINE[i] + t * (CANONICAL_TIMELINE[i + 1] - CANONICAL_TIMELINE[i]);
  };
  const fromCanonical = (lang, canonical) => {
    const timeline = MEDIA[lang].timeline;
    const i = segmentFor(CANONICAL_TIMELINE, canonical);
    const span = CANONICAL_TIMELINE[i + 1] - CANONICAL_TIMELINE[i] || 1;
    const t = clamp((canonical - CANONICAL_TIMELINE[i]) / span, 0, 1);
    return timeline[i] + t * (timeline[i + 1] - timeline[i]);
  };
  const setCaptionSources = (lang) => {
    const captions = MEDIA[lang].captions;
    trackEls.forEach((track) => {
      const code = track.srclang || track.getAttribute('srclang');
      const next = captions[code];
      if (next && track.getAttribute('src') !== next) {
        track.setAttribute('src', next);
        if (track.track) track.track.mode = 'disabled';
      }
    });
  };
  const showCaption = (lang) => {
    trackEls.forEach((track) => {
      // Subtitles stay off by default; the chosen language is ready in the player's CC menu.
      if (track.track) track.track.mode = track.srclang === lang ? 'hidden' : 'disabled';
    });
  };
  const captureSnapshot = () => ({
    canonical: toCanonical(audioLang, Number.isFinite(video.currentTime) ? video.currentTime : 0),
    wasPlaying: !video.paused && !video.ended,
    wasMuted: video.muted,
    volume: video.volume,
    rate: video.playbackRate,
  });
  const notice = (message) => {
    let el = document.querySelector('.intro-video-error');
    if (!el && video.parentElement && document.createElement) {
      el = document.createElement('p');
      el.className = 'intro-video-error';
      el.setAttribute('role', 'alert');
      video.parentElement.appendChild(el);
    }
    if (el) { el.textContent = message; el.hidden = false; }
  };

  const switchAudio = (nextLang) => {
    const lang = LANGS.includes(nextLang) ? nextLang : 'en';
    setCaptionSources(lang); showCaption(lang);
    const next = MEDIA[lang];
    if (!source || source.getAttribute('src') === next.src) { audioLang = lang; pendingSnapshot = null; return; }
    if (!pendingSnapshot) pendingSnapshot = captureSnapshot();
    const snapshot = pendingSnapshot;
    const token = ++switchToken;
    const restore = () => {
      if (token !== switchToken) return;
      video.currentTime = clamp(fromCanonical(lang, snapshot.canonical), 0, Math.max(0, next.duration - 0.05));
      video.muted = snapshot.wasMuted; video.volume = snapshot.volume; video.playbackRate = snapshot.rate;
      audioLang = lang; pendingSnapshot = null;
      if (snapshot.wasPlaying) video.play().catch(() => {});
    };
    const failed = () => {
      if (token !== switchToken) return;
      pendingSnapshot = null;
      notice('This localized narration could not be loaded. Please use the video controls to try again or select another language.');
    };
    video.addEventListener('loadedmetadata', restore, { once: true });
    video.addEventListener('error', failed, { once: true });
    source.setAttribute('src', next.src);
    video.load();
  };

  window.addEventListener('ipxcom:languagechange', (event) => switchAudio(event.detail?.lang || 'en'));
  const initialLang = document.documentElement?.dataset?.language || 'en';
  setCaptionSources(initialLang);
  showCaption(initialLang);
  // i18n dispatches the initial saved-language event before this deferred script runs.
  // Explicitly synchronize the audio source without starting playback.
  switchAudio(initialLang);
})();
