/* أدوات الفحص: تأكيدات بسيطة + helpers بتتحقن في الصفحة قبل أي سكربت. */

export function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

export function eq(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error(`${msg}: متوقع ${JSON.stringify(expected)}، طلع ${JSON.stringify(actual)}`);
  }
}

export function near(actual, expected, tol, msg) {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tol) {
    throw new Error(`${msg}: متوقع ${expected} ±${tol}، طلع ${actual}`);
  }
}

export function includes(haystack, needle, msg) {
  if (!String(haystack).includes(needle)) {
    throw new Error(`${msg}: "${needle}" مش موجود في "${String(haystack).slice(0, 160)}"`);
  }
}

export function notIncludes(haystack, needle, msg) {
  if (String(haystack).includes(needle)) {
    throw new Error(`${msg}: "${needle}" موجود في الصفحة ولازم ما يكونش`);
  }
}

export function greater(actual, min, msg) {
  if (!(actual > min)) throw new Error(`${msg}: متوقع أكبر من ${min}، طلع ${actual}`);
}

export function truthy(v, msg) {
  if (!v) throw new Error(msg);
}

/**
 * بتتحقن في الصفحة قبل تحميل أي سكربت.
 * لازم تفضل دالة مستقلة (ما تشاورش على أي حاجة بره نطاقها) عشان puppeteer يبعت نصها.
 */
export function installPageHelpers() {
  window.__qa = {
    errs: [],
    settle(n = 24, dt = 0.05) {
      if (!window.__app) return false;
      for (let i = 0; i < n; i++) window.__app.advance(dt);
      return true;
    },
    body(key) {
      return (window.__app.bodies || []).find((b) => b.key === key) || null;
    },
    /** أول نقطة على الشاشة فوق الـcanvas نفسه (مش فوق لوحة أو كارت) */
    freePoint() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cands = [];
      for (let fy = 0.4; fy <= 0.8; fy += 0.08) {
        for (let fx = 0.32; fx <= 0.68; fx += 0.06) {
          cands.push([Math.round(w * fx), Math.round(h * fy)]);
        }
      }
      for (const [x, y] of cands) {
        const el = document.elementFromPoint(x, y);
        if (el && el.id === 'scene') return { x, y };
      }
      return null;
    },
    /** نقطة فوق الـoverlay بتاع المقارنة بعيد عن الأزرار */
    overlayPoint() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cands = [
        [0.5, 0.8],
        [0.35, 0.85],
        [0.5, 0.7],
        [0.65, 0.85],
        [0.5, 0.6],
      ];
      for (const [fx, fy] of cands) {
        const x = Math.round(w * fx);
        const y = Math.round(h * fy);
        const el = document.elementFromPoint(x, y);
        if (!el || !el.closest('#compare')) continue;
        if (el.closest('button, select, a, input, label, [role="button"]')) continue;
        return { x, y };
      }
      return null;
    },
    hudNameHidden() {
      const el = document.querySelector('.hud-name');
      return el ? getComputedStyle(el).display === 'none' : null;
    },
    titleOpacity() {
      const ws = [...document.querySelectorAll('#card-title .w')];
      if (!ws.length) return -1;
      return Math.min(...ws.map((w) => parseFloat(getComputedStyle(w).opacity)));
    },
  };
  window.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    window.__qa.errs.push('unhandledrejection: ' + (r && r.message ? r.message : String(r)));
  });
  window.addEventListener('error', (e) => {
    window.__qa.errs.push('error: ' + e.message);
  });
}

/** سحب باللمس عبر CDP (Chrome بتحوّله لـpointer events بنوع touch) */
export async function touchDrag(page, x, y, dx, dy, steps = 3) {
  const cdp = await page.createCDPSession();
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y, id: 1 }],
  });
  for (let i = 1; i <= steps; i++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + (dx * i) / steps, y: y + (dy * i) / steps, id: 1 }],
    });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
}
