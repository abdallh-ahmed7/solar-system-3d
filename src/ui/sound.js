/**
 * sound.js — صوت المحيط + مؤثرات الواجهة (المرحلة 5)
 * مفلوت افتراضيًا، وبيبدأ بس بعد ضغطة حقيقية من المستخدم (قواعد autoplay).
 */
export function createSound() {
  const amb = new Audio(new URL('audio/ambient.mp3', document.baseURI).href);
  amb.loop = true;
  amb.preload = 'auto';
  amb.volume = 0;

  const clickSfx = new Audio(new URL('audio/click.mp3', document.baseURI).href);
  clickSfx.preload = 'auto';
  clickSfx.volume = 0.5;

  const whooshSfx = new Audio(new URL('audio/whoosh.mp3', document.baseURI).href);
  whooshSfx.preload = 'auto';
  whooshSfx.volume = 0.4;

  let on = false;
  let fadeTimer = null;

  function fadeTo(target, ms = 700) {
    if (fadeTimer) clearInterval(fadeTimer);
    const start = amb.volume;
    const t0 = performance.now();
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      amb.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k >= 1) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (target === 0) amb.pause();
      }
    }, 40);
  }

  async function enable() {
    try {
      await amb.play();
    } catch (e) {
      return false;
    }
    on = true;
    fadeTo(0.5, 1200);
    return true;
  }

  function disable() {
    on = false;
    fadeTo(0, 500);
  }

  function play(name) {
    if (!on) return;
    const el = name === 'whoosh' ? whooshSfx : clickSfx;
    try {
      el.currentTime = 0;
    } catch (e) {
      /* لو الملف لسه ما اتحمّلش، بنكمّل ونحاول نشغّله برضه */
    }
    // play() بترجع Promise: أي منع من المتصفح بيطلع rejection مش exception،
    // فـtry/catch ما بيمسكهوش. بنمسك الـrejection نفسه عشان ما يطلعش unhandled.
    const playing = el.play();
    if (playing && typeof playing.catch === 'function') playing.catch(() => {});
  }

  return {
    get enabled() {
      return on;
    },
    async toggle() {
      if (on) {
        disable();
        return false;
      }
      return enable();
    },
    play,
  };
}
