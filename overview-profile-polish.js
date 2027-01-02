/* Additive patch. Keeps the router, overview artwork and existing desktop
   profile structure intact. Compatible with the existing mobile companion. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const base = new URL('.', document.currentScript.src);
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('overview-profile-polish.css?v=1', base).href;
  document.head.append(stylesheet);
  const mobile = window.matchMedia('(max-width: 820px)');

  function mountOverview() {
    const row = main.querySelector('.bo-layout .bo-row');
    if (!row) return;
    const community = row.querySelector('.bo-community');
    if (!community || row.querySelector('.bo-feature-row')) return;
    const pair = document.createElement('div');
    pair.className = 'bo-feature-row';

    const poster = document.createElement('a');
    poster.className = 'bo-meet-bjorbson';
    poster.href = '#character/0';
    poster.setAttribute('aria-label', 'Meet Bjorbson — Follow His Journey');
    const picture = document.createElement('picture');
    const still = document.createElement('source');
    still.media = '(prefers-reduced-motion: reduce)';
    still.srcset = new URL('assets/meet-bjorbson-still.webp', base).href;
    const image = document.createElement('img');
    image.src = new URL('assets/meet-bjorbson.webp', base).href;
    image.width = 540;
    image.height = 720;
    image.alt = '';
    image.decoding = 'async';
    picture.append(still, image);
    poster.append(picture);
    community.before(pair);
    pair.append(poster, community);
  }

  function arrangeBjorbsonProfile() {
    const profile = main.querySelector('.brp-profile.brp-bjorbson-layout');
    if (!profile) return;
    const top = profile.querySelector('.brp-top');
    const left = top?.querySelector('.brp-left-stack');
    const right = top?.querySelector('.brp-right-stack');
    const passport = left?.querySelector('.brp-passport');
    const professions = left?.querySelector('.brp-professions');
    const video = top?.querySelector('.brp-story-video');
    const summary = right?.querySelector('.brp-story-frame');
    if (!left || !right || !passport || !professions || !video || !summary) return;
    // Move the existing video (never duplicate or recreate the YouTube iframe).
    // On mobile its DOM reading order matches the visual layout.
    if (mobile.matches) {
      if (video.parentElement !== left || passport.nextElementSibling !== video)
        passport.after(video);
    } else {
      if (video.parentElement !== right || video.nextElementSibling !== summary)
        summary.before(video);
    }
  }

  function mount() {
    mountOverview();
    arrangeBjorbsonProfile();
  }
  new MutationObserver(mount).observe(main, {childList: true, subtree: true});
  if (mobile.addEventListener) mobile.addEventListener('change', mount);
  else mobile.addListener(mount);
  mount();
})();
