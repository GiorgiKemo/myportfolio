import { tr, inquiry } from '../i18n/client';
import { track } from './analytics';
// Home page motion + interactions.
import './chrome';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hardwareWebGL } from './gl-support';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Keep ScrollTrigger in sync with Lenis smooth scrolling. Lenis also moves onto GSAP's ticker so
// scroll position and every scrubbed animation update in the same frame (two separate rAF loops
// left them a frame apart, which read as judder on 60Hz desktop displays).
const lenis = window.__lenis;
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  lenis.options.autoRaf = false; // its own loop stops after the frame already queued
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// ---------- intro (normally already started by the inline script in Hero) ----------
root.classList.add('is-loaded');

// ---------- WebGL: hero orb after first paint, lab when it comes near ----------
const idle = (cb: () => void) => {
  const run = () => {
    if (window.__lenis?.isScrolling && Math.abs(window.__lenis.velocity) > 0.1) { setTimeout(() => idle(cb), 150); return; }
    cb();
  };
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1200 });
  else setTimeout(run, 300);
};

const heroCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
const lab = document.querySelector<HTMLElement>('[data-lab]');
let gpu: boolean | undefined;
const canRender = () => gpu ??= hardwareWebGL();
if (heroCanvas) {
  const load = () => idle(() => {
    if (!canRender()) { lab?.classList.add('no-webgl'); return; }
    import('./hero-gl').then((m) => idle(() => { m.mountHero(heroCanvas); }));
  });
  if (document.readyState === 'complete') load();
  else addEventListener('load', load, { once: true });
}

if (lab) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    idle(() => {
      if (!canRender()) { lab.classList.add('no-webgl'); return; }
      import('./lab-gl').then((m) => idle(() => {
        m.mountLab(lab).catch(() => lab.classList.add('no-webgl'));
      })).catch(() => lab.classList.add('no-webgl'));
    });
  }, { rootMargin: '600px 0px' });
  io.observe(lab);
}

// ---------- SVG (SMIL) animations: only run while on screen ----------
// SMIL runs on the main thread and re-lays out the SVG every frame, which also made the browser
// re-hit-test the page under the pointer every frame. Chrome keeps ticking it even when it is far
// off screen, so the whole page did a layout + paint 60 times a second while idle. Pausing it while
// it's out of view changes nothing anyone can see; it resumes from the same point when it returns.
const smil = new Set<SVGSVGElement>();
document.querySelectorAll('animate, animateMotion, animateTransform').forEach((a) => {
  const svg = (a as SVGElement).ownerSVGElement;
  if (svg) smil.add(svg);
});
if (smil.size && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const svg = e.target as SVGSVGElement;
    if (e.isIntersecting) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }));
  smil.forEach((svg) => io.observe(svg));
}

// ---------- marquees: constant drift, sped up by scroll velocity ----------
document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((mq) => {
  const track = mq.querySelector<HTMLElement>('.mq-track');
  if (!track || reduced) return;
  const dir = mq.classList.contains('mq-rev') ? 1 : -1;
  let x = 0;
  let boost = 0;
  let visible = false;
  let half = 0;
  new ResizeObserver(([entry]) => { half = entry.contentRect.width / 2; }).observe(track);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(mq);
  ScrollTrigger.create({ onUpdate: (self) => { boost = Math.min(12, Math.abs(self.getVelocity()) / 220); } });
  gsap.ticker.add((_t, dtMs) => {
    if (!visible || !half) return;
    boost *= 0.94;
    x += dir * (0.6 + boost) * (dtMs / 16.7);
    if (x <= -half) x += half;
    if (x >= 0 && dir > 0) x -= half;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
});

// ---------- manifesto: words light up as the paragraph scrolls through ----------
document.querySelectorAll<HTMLElement>('[data-scrub-text]').forEach((el) => {
  const text = (el.textContent ?? '').trim();
  const words = text.split(/\s+/);
  el.innerHTML = `<span class="sr-only">${text}</span>` + words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  const spans = [...el.querySelectorAll<HTMLElement>('.w')];
  const shown = spans.map(() => '');
  if (reduced) { spans.forEach((s) => (s.style.opacity = '1')); return; }
  ScrollTrigger.create({
    trigger: el,
    start: 'top 80%',
    end: 'bottom 45%',
    scrub: true,
    onUpdate: (self) => {
      const lit = self.progress * spans.length;
      // Only touch words whose value changed; rewriting every span each frame forced full restyles.
      spans.forEach((s, i) => {
        const v = Math.max(0.4, Math.min(1, lit - i + 1)).toFixed(2);
        if (v !== shown[i]) { shown[i] = v; s.style.opacity = v; }
      });
    },
  });
});

// ---------- counters ----------
document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
  const to = Number(el.dataset.count);
  if (reduced || !to) return;
  const obj = { v: 0 };
  el.textContent = '0';
  ScrollTrigger.create({
    trigger: el,
    start: 'top 90%',
    once: true,
    onEnter: () => gsap.to(obj, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = String(Math.round(obj.v)); } }),
  });
});

// ---------- selected work: sticky horizontal rail on wide screens ----------
const mm = gsap.matchMedia();
mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
  const rail = document.querySelector<HTMLElement>('[data-rail]');
  const track = document.querySelector<HTMLElement>('[data-rail-track]');
  if (!rail || !track) return;
  const distance = () => Math.max(0, track.scrollWidth - rail.clientWidth);
  // Never pin the cards under the floating header. Cards are sized from their real preview ratio
  // and caption height (which varies with fonts, language and window width) so the whole card fits
  // between the header and the bottom edge, then centred in the space below the header.
  const pill = document.querySelector<HTMLElement>('[data-header] .sh-inner');
  const cards = [...track.querySelectorAll<HTMLElement>('.card')].filter((c) => c.querySelector('.card-media'));
  const fitCards = (clear: number) => {
    const natural = Math.min(innerWidth * 0.58, 880);
    rail.style.removeProperty('--rail-card-w');
    // Two passes: a narrower card can wrap its caption onto more lines.
    for (let pass = 0; pass < 2 && cards.length; pass += 1) {
      let ratio = 0, caption = 0;
      for (const card of cards) {
        const media = card.querySelector<HTMLElement>('.card-media')!;
        ratio = Math.max(ratio, media.offsetHeight / Math.max(1, card.offsetWidth));
        caption = Math.max(caption, card.offsetHeight - media.offsetHeight);
      }
      if (!ratio) return;
      const room = innerHeight - clear - 24 - caption;
      const width = Math.round(Math.max(360, Math.min(natural, room / ratio)));
      rail.style.setProperty('--rail-card-w', `${width}px`);
    }
  };
  const measure = () => {
    const clear = pill ? pill.offsetTop + pill.offsetHeight + 20 : 96;
    fitCards(clear);
    const height = track.offsetHeight;
    rail.style.setProperty('--rail-height', `${height + distance()}px`);
    rail.style.setProperty('--rail-top', `${Math.max(clear, (innerHeight - height + clear) / 2)}px`);
  };
  rail.classList.add('is-horizontal');
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);
  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: rail,
      start: () => `top ${rail.style.getPropertyValue('--rail-top')}`,
      end: () => `+=${distance()}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  return () => {
    tween.scrollTrigger?.kill();
    ScrollTrigger.removeEventListener('refreshInit', measure);
    rail.classList.remove('is-horizontal');
    rail.style.removeProperty('--rail-height');
    rail.style.removeProperty('--rail-top');
    rail.style.removeProperty('--rail-card-w');
  };
});

// ---------- big headings drift slightly for depth ----------
if (!reduced) {
  gsap.utils.toArray<HTMLElement>('.work-title, .caps-head h2, .contact-title').forEach((h) => {
    gsap.fromTo(h, { yPercent: 12 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// ---------- project index: floating preview follows the pointer ----------
const float = document.querySelector<HTMLElement>('[data-index-float]');
const floatImg = float?.querySelector('img');
if (float && floatImg && finePointer && !reduced) {
  let fx = 0, fy = 0, tx = 0, ty = 0, on = false;
  document.querySelectorAll<HTMLAnchorElement>('[data-index] .row').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      floatImg.src = row.dataset.preview ?? '';
      floatImg.style.cssText = row.dataset.previewStyle ?? '';
      float.classList.add('is-on');
      on = true;
    });
    row.addEventListener('pointerleave', () => { float.classList.remove('is-on'); on = false; });
  });
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  gsap.ticker.add(() => {
    if (!on && !float.classList.contains('is-on')) return;
    fx += (tx - fx) * 0.14; fy += (ty - fy) * 0.14;
    const tilt = Math.max(-12, Math.min(12, (tx - fx) * 0.08));
    float.style.transform = `translate3d(${fx + 28}px, ${fy - 110}px, 0) rotate(${tilt}deg)`;
  });
}

// ---------- spotlight cards ----------
document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// ---------- contact form (EmailJS, same account as the previous site) ----------
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const label = form.querySelector<HTMLElement>('[data-submit-label]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const subject = form.querySelector<HTMLInputElement>('#cf-subject')!;
  const message = form.querySelector<HTMLTextAreaElement>('#cf-message')!;

  let formStarted = false;
  form.addEventListener('focusin', () => {
    if (formStarted) return;
    formStarted = true;
    track('contact_form_start', { placement: 'home_contact' });
  });

  document.querySelectorAll<HTMLElement>('[data-offer]').forEach((a) => a.addEventListener('click', () => {
    const offer = a.dataset.offer!;
    // The visible (possibly translated) offer name goes into the message; analytics keep the English id.
    const card = a.closest('.offer');
    const shown = card?.querySelector('h3')?.textContent?.trim() || offer;
    const price = card?.querySelector('.offer-price')?.textContent?.trim();
    const isNotSure = offer === 'Not sure yet';
    ({ subject: subject.value, message: message.value } = inquiry(shown, isNotSure ? undefined : price, isNotSure));
    track('service_offer_click', { offer, placement: 'services_section' });
  }));

  // Track expanding package full details so popular packages are visible in GA4.
  document.querySelectorAll<HTMLDetailsElement>('.offer details').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      const offer = d.closest('.offer')?.querySelector<HTMLElement>('[data-offer]')?.dataset.offer || 'unknown';
      track('service_details_toggle', { offer });
    });
  });

  // Service package category filter tabs
  const svcFilters = document.querySelector<HTMLElement>('[data-svc-filters]');
  const svcGrid = document.querySelector<HTMLElement>('[data-svc-grid]');
  if (svcFilters && svcGrid) {
    const cards = [...svcGrid.querySelectorAll<HTMLElement>('.offer[data-group]')];
    svcFilters.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-svc-filter]');
      if (!b) return;
      const g = b.dataset.svcFilter ?? 'all';
      svcFilters.querySelectorAll('button[data-svc-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      track('service_filter_click', { filter: g });
      const apply = () => {
        svcGrid.classList.toggle('is-filtered', g !== 'all');
        cards.forEach((c) => { c.hidden = g !== 'all' && c.dataset.group !== g; });
      };
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
      if (doc.startViewTransition && !reduced) doc.startViewTransition(apply);
      else apply();
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((f) => {
      const ok = f.checkValidity() && f.value.trim() !== '';
      f.closest('.field')?.classList.toggle('is-invalid', !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      status.className = 'form-status err';
      status.textContent = tr('Please fill in every field with a valid email.');
      track('contact_form_error', { reason: 'validation', placement: 'home_contact' });
      return;
    }
    button.disabled = true;
    label.textContent = tr('Sending…');
    status.className = 'form-status';
    status.textContent = '';
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        import.meta.env.PUBLIC_EMAILJS_SERVICE_ID || 'service_4nfbd67',
        import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID || 'template_p099j7y',
        { name: data.name, email: data.email, subject: data.subject, message: data.message },
        { publicKey: import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY || '02CPxeXz4EuwYVpqv' },
      );
      form.reset();
      formStarted = false;
      status.className = 'form-status ok';
      status.textContent = tr('Thank you! Your message is on its way. I will get back to you soon.');
      track('contact_form_submit', { placement: 'home_contact' });
    } catch {
      status.className = 'form-status err';
      status.textContent = tr('Something went wrong. Please email contact@giorgi.codes directly.');
      track('contact_form_error', { reason: 'send_failed', placement: 'home_contact' });
    } finally {
      button.disabled = false;
      label.textContent = tr('Send message');
    }
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
