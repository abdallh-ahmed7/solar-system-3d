import fs from 'node:fs';

/**
 * مكان متصفح Chrome.
 * puppeteer-core ما بينزّلش متصفح، فلازم نلاقي واحد مثبّت على الجهاز.
 * CHROME_PATH بياخد الأولوية، وبعده المسارات المعروفة لكل نظام.
 */
const CANDIDATES = {
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ],
  win32: [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ],
  linux: [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
  ],
};

export function resolveChrome() {
  const fromEnv = process.env.CHROME_PATH;
  if (fromEnv) {
    if (!fs.existsSync(fromEnv)) {
      throw new Error(
        `CHROME_PATH بيشاور على ملف مش موجود: ${fromEnv}\n` +
          'ظبّطه على مسار المتصفح الصحيح، مثال: CHROME_PATH=/usr/bin/google-chrome npm run qa'
      );
    }
    return fromEnv;
  }
  const list = CANDIDATES[process.platform] || CANDIDATES.linux;
  for (const p of list) if (fs.existsSync(p)) return p;
  throw new Error(
    'مش لاقي Chrome على الجهاز، وpuppeteer-core ما بينزّلش متصفح معاه.\n' +
      'ثبّت Google Chrome أو Chromium، أو حدّد المسار:\n' +
      '  CHROME_PATH=/path/to/chrome npm run qa\n' +
      `المسارات اللي اتجرّبت:\n  ${list.join('\n  ')}`
  );
}
