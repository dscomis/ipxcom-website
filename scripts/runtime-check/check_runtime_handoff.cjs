const fs = require('fs');
const vm = require('vm');
const assert = require('assert/strict');
const path = require('path');
const root = process.argv[2];
if (!root) throw new Error('Pass source-review project root');
const read = name => fs.readFileSync(path.join(root, 'client/public', name), 'utf8');
let failed = 0;
function test(name, fn) {
  try { fn(); console.log('PASS', name); }
  catch (e) { failed++; console.log('FAIL', name, e.message); }
}
class Target {
  constructor() { this.events = new Map(); }
  addEventListener(name, fn, options = {}) {
    if (!this.events.has(name)) this.events.set(name, []);
    this.events.get(name).push({ fn, once: options.once });
  }
  removeEventListener(name, fn) {
    this.events.set(name, (this.events.get(name) || []).filter(x => x.fn !== fn));
  }
  dispatchEvent(event) {
    for (const item of [...(this.events.get(event.type) || [])]) {
      if (item.once) this.removeEventListener(event.type, item.fn);
      item.fn.call(this, event);
    }
    return true;
  }
}
class Element extends Target {
  constructor() { super(); this.attrs = {}; this.childNodes = []; this.dataset = {}; this.textContent = ''; }
  setAttribute(key, value) { this.attrs[key] = value; }
  getAttribute(key) { return this.attrs[key] ?? null; }
  appendChild(el) { this.childNodes.push(el); return el; }
  append(...els) { els.forEach(el => this.appendChild(el)); }
  querySelector() { return null; }
}
const CustomEvent = class { constructor(type, init = {}) { this.type = type; this.detail = init.detail; } };
function i18nFixture(savedLanguage) {
  const nav = new Element();
  const document = new Target();
  Object.assign(document, {
    readyState: 'interactive', documentElement: new Element(), head: new Element(),
    createElement: () => new Element(),
    querySelector: selector => selector === '#main-nav' ? nav : null,
    querySelectorAll: () => [],
  });
  const window = new Target();
  const values = { 'ipxcom-language': savedLanguage };
  const ctx = { document, window, CustomEvent, Node: { TEXT_NODE: 3 }, localStorage: {
    getItem: key => values[key] ?? null,
    setItem: (key, value) => { values[key] = value; },
  }, console };
  vm.createContext(ctx);
  const code = read('i18n.js').replace('const init=()=>', 'globalThis.__D = D; const init=()=>');
  vm.runInContext(code, ctx);
  return { ctx, nav };
}
test('i18n executes and restores saved Chinese picker', () => {
  const { ctx, nav } = i18nFixture('zh');
  assert.equal(ctx.document.documentElement.dataset.language, 'zh');
  assert.equal(nav.childNodes.length, 1);
});
test('Chinese dictionary covers the existing language-key union', () => {
  const { ctx } = i18nFixture('zh');
  assert.ok(ctx.__D?.zh, 'Chinese dictionary missing');
  const union = new Set(['es','ar','ru','fr'].flatMap(lang => Object.keys(ctx.__D[lang] || {})));
  const missing = [...union].filter(key => !Object.hasOwn(ctx.__D.zh, key));
  assert.equal(missing.length, 0, `Missing ${missing.length} Chinese keys: ${missing.slice(0, 8).join(' | ')}`);
});
function videoFixture(savedLanguage = 'en', playing = false) {
  const window = new Target();
  window.location = { origin: 'https://www.ipxcom.com' };
  const source = new Element();
  source.setAttribute('src', '/manus-storage/ipxcom-intro-en-20261114_5429427b.mp4');
  const tracks = ['en','es','ar','ru','fr','zh'].map(lang => {
    const el = new Element(); el.srclang = lang; el.track = { mode: 'disabled' };
    Object.defineProperty(el, 'src', { get: () => `${window.location.origin}${el.getAttribute('src') || ''}` });
    return el;
  });
  const video = new Target();
  Object.assign(video, { currentTime: 20.48, duration: 55.266667, readyState: 1,
    paused: !playing, ended: false, muted: true, volume: 0.4, playbackRate: 1.25,
    playCalls: 0, loadCalls: 0,
    querySelector: () => source, querySelectorAll: () => tracks,
    load() { this.loadCalls++; this.currentTime = 0; this.paused = true; this.readyState = 0; },
    play() { this.playCalls++; this.paused = false; return Promise.resolve(); },
    pause() { this.paused = true; },
  });
  const document = { documentElement: { dataset: { language: savedLanguage } },
    querySelector: selector => selector === '#ipxcom-intro-video' ? video : null,
  };
  const ctx = { window, document, console, URL, setTimeout, clearTimeout };
  vm.createContext(ctx); vm.runInContext(read('video-intro.js'), ctx);
  const change = lang => window.dispatchEvent(new CustomEvent('ipxcom:languagechange', { detail: { lang } }));
  return { video, source, tracks, change };
}
test('saved Chinese initializes Chinese audio without autoplay', () => {
  const { source, video } = videoFixture('zh');
  assert.match(source.getAttribute('src'), /intro-zh-20261114_/);
  video.dispatchEvent({ type: 'loadedmetadata' });
  assert.equal(video.playCalls, 0);
});
test('rapid swaps preserve scene and previously playing state', () => {
  const { video, source, change } = videoFixture('en', true);
  change('zh'); change('fr');
  video.duration = 62.41; video.readyState = 1;
  video.dispatchEvent({ type: 'loadedmetadata' });
  assert.match(source.getAttribute('src'), /intro-fr-20261114_/);
  assert.ok(Math.abs(video.currentTime - 25.12) < 0.01, `Expected French scene time 25.12, got ${video.currentTime}`);
  assert.equal(video.paused, false);
  assert.equal(video.muted, true); assert.equal(video.volume, 0.4); assert.equal(video.playbackRate, 1.25);
});
test('rapid swaps preserve paused state', () => {
  const { video, change } = videoFixture('en', false);
  change('zh'); change('fr');
  video.duration = 62.41; video.readyState = 1;
  video.dispatchEvent({ type: 'loadedmetadata' });
  assert.ok(Math.abs(video.currentTime - 25.12) < 0.01);
  assert.equal(video.playCalls, 0); assert.equal(video.paused, true);
});
process.exitCode = failed ? 1 : 0;
