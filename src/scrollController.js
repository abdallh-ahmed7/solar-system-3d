import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * scrollController.js — ربط السكرول بالكاميرا (المرحلة 3)
 * ScrollTrigger بيقرأ نسبة التمرير، والكاميرا بتلحقها بنعومة.
 * وفي وضع التركيز: السكرول يحرّك الكوكب يمين/شمال، والسحب يدوّره.
 */
export function createScrollController({ track, canvas, cam, hooks = {} }) {
  const rail = document.getElementById('rail-fill');
  const label = document.getElementById('station-label');
  const hint = document.getElementById('scroll-hint');
  const backBtn = document.getElementById('back-btn');
  const tip = document.getElementById('tip');

  let lastLabel = '';
  let dragState = null;
  let downAt = null;

  /* ---------- ScrollTrigger ---------- */
  const st = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: (self) => {
      if (cam.state.focused) return;
      cam.setTarget(self.progress);
    },
  });

  /* ---------- مؤشر التقدم + اسم المحطة ---------- */
  function paint() {
    const p = cam.state.progress;
    if (rail) rail.style.transform = `scaleY(${Math.max(0.001, p)})`;
    const name = cam.stationName();
    if (label && name !== lastLabel) {
      lastLabel = name;
      label.textContent = name;
      label.classList.remove('pop');
      void label.offsetWidth;
      label.classList.add('pop');
    }
    if (hint) hint.classList.toggle('gone', p > 0.015);
  }

  /* ---------- تحويم / نقر ---------- */
  function toNdc(e) {
    return {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -((e.clientY / window.innerHeight) * 2 - 1),
    };
  }

  function setHover(target) {
    if (cam.state.hovered === target) return;
    cam.state.hovered = target;
    canvas.style.cursor = target ? 'pointer' : cam.state.focused ? 'grab' : 'grab';
    if (tip) {
      if (target) {
        tip.textContent = target.name;
        tip.hidden = false;
      } else {
        tip.hidden = true;
      }
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    const n = toNdc(e);
    cam.pointer.tx = n.x;
    cam.pointer.ty = -n.y;
    if (tip && cam.state.hovered) {
      tip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 12}px)`;
    }
    if (dragState) {
      hooks.onDrag?.(e.clientX - dragState.x, e.clientY - dragState.y);
      dragState = { x: e.clientX, y: e.clientY };
      return;
    }
    if (cam.state.flying) return;
    setHover(cam.pickAt(n.x, n.y));
  });

  canvas.addEventListener('pointerleave', () => setHover(null));

  canvas.addEventListener('pointerdown', (e) => {
    downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
    if (cam.state.focused) {
      dragState = { x: e.clientX, y: e.clientY };
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture?.(e.pointerId);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    const wasDrag = dragState && Math.hypot(e.clientX - dragState.x, e.clientY - dragState.y) > 2;
    dragState = null;
    if (cam.state.focused) canvas.style.cursor = 'grab';
    if (!downAt) return;
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
    const quick = performance.now() - downAt.t < 600;
    downAt = null;
    if (moved > 8 || !quick || wasDrag) return;

    const n = toNdc(e);
    const target = cam.pickAt(n.x, n.y);
    if (target && target !== cam.state.focused) {
      enterFocus(target);
    } else if (!target && cam.state.focused) {
      // نقرة في الفراغ وهي مركز على جرم: مفيش حاجة (الرجوع بزر أو ESC)
    }
  });

  /* ---------- الدخول والخروج من وضع التركيز ---------- */
  let savedScroll = 0;

  function enterFocus(target, opts) {
    savedScroll = window.scrollY;
    document.body.classList.add('focus-mode');
    canvas.style.touchAction = 'none';
    hooks.onFocus?.(target);
    if (opts && opts.side) cam.focusSide(target, opts.dir, opts);
    else cam.focus(target);
    // نطوي كارت الحالة عشان الكوكب ياخد الكادر
    const card = document.getElementById('status-card');
    if (card && !card.classList.contains('collapsed')) {
      card.classList.add('collapsed');
      const t = document.getElementById('sc-toggle');
      if (t) t.textContent = '+';
    }
    if (backBtn) backBtn.hidden = false;
    if (label) {
      label.textContent = target.name;
      label.classList.add('pop');
    }
  }

  function exitFocus() {
    if (!cam.state.focused) return;
    hooks.onUnfocus?.(cam.state.focused);
    cam.unfocus();
    document.body.classList.remove('focus-mode');
    canvas.style.touchAction = '';
    if (backBtn) backBtn.hidden = true;
    window.scrollTo({ top: savedScroll, behavior: 'auto' });
  }

  backBtn?.addEventListener('click', exitFocus);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') exitFocus();
  });

  /* ---------- السكرول في وضع التركيز = تحريك الكوكب ---------- */
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!cam.state.focused) return;
      e.preventDefault();
      cam.panBy(e.deltaY * 0.0022);
    },
    { passive: false }
  );

  /* ---------- التحديث ---------- */
  function update() {
    paint();
    if (backBtn) backBtn.hidden = !cam.state.focused;
  }

  return {
    st,
    update,
    enterFocus,
    exitFocus,
    get progress() {
      return cam.state.progress;
    },
  };
}
