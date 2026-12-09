// Homepage cyber video subtitles (Dec 8, 2026).
// The narration is English only, so when the site language is not English
// we show that language's subtitles; in English they stay off but remain
// available from the player's CC menu.
(function () {
  const video = document.getElementById('ipxcom-cyber-video');
  if (!video) return;
  const apply = (lang) => {
    for (const t of video.textTracks) t.mode = (lang !== 'en' && t.language === lang) ? 'showing' : 'disabled';
  };
  const current = () => { try { return localStorage.getItem('ipxcom-language') || 'en'; } catch (e) { return 'en'; } };
  let lang = current();
  apply(lang);
  video.addEventListener('loadedmetadata', () => apply(lang));
  window.addEventListener('ipxcom:languagechange', (e) => { lang = (e.detail && e.detail.lang) || 'en'; apply(lang); });
})();
