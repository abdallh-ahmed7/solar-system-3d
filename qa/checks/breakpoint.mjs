import { eq } from '../lib/helpers.mjs';

/**
 * نقطة التحوّل 860: لازم الـCSS والـJS يتفقوا على نفس الرقم.
 * الـJS بيتشاف من حاجة حقيقية بتتغير مع MOBILE_MAX، مش من كلاس زينة:
 * interiorUI بيستخدم MOBILE_MAX عشان shiftY بتاع التشريح (-0.2 على الموبايل، 0 على الديسكتوب).
 */
const atWidth = async (page, width, height = 900) => {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.reload({ waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction('window.__ready === true', { timeout: 90000 });
};

const cutawayShift = async (page) => {
  await page.evaluate(() => window.__app.setProgress(window.__app.cam.progressOfStation(3)));
  await page.waitForFunction(() => document.body.dataset.cardKey === 'earth', { timeout: 20000 });
  await page.evaluate(() => document.getElementById('core-btn').click());
  await page.waitForFunction(() => document.body.classList.contains('core-on'), { timeout: 15000 });
  const shiftY = await page.evaluate(() => window.__app.cam.state.side && window.__app.cam.state.side.shiftY);
  await page.evaluate(() => document.getElementById('core-close').click());
  await page.waitForFunction(() => !document.body.classList.contains('core-on'), { timeout: 10000 });
  return shiftY;
};

export const breakpointChecks = [
  {
    id: 'B01',
    name: 'عند 860px: الـCSS موبايل والـJS كمان (shiftY = -0.2)',
    async run({ page }) {
      await atWidth(page, 860);
      const css = await page.evaluate(() => window.__qa.hudNameHidden());
      eq(css, true, 'الـCSS عند 860 لازم يتعامل كموبايل (أسماء الـHUD مخفية)');
      eq(await cutawayShift(page), -0.2, 'shiftY بتاع التشريح عند 860');
    },
  },
  {
    id: 'B02',
    name: 'عند 861px: الـCSS ديسكتوب والـJS كمان (shiftY = 0)',
    async run({ page }) {
      await atWidth(page, 861);
      const css = await page.evaluate(() => window.__qa.hudNameHidden());
      eq(css, false, 'الـCSS عند 861 لازم يتعامل كديسكتوب (أسماء الـHUD ظاهرة)');
      eq(await cutawayShift(page), 0, 'shiftY بتاع التشريح عند 861');
    },
  },
];
