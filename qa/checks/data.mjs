import { FACTS, ORDER, TELEMETRY, DOTS, SOURCES } from '../../src/data/stationFacts.js';
import { BODIES, UNIT_KM } from '../../src/scene/compareMode.js';
import { TRUE_RADII } from '../../src/data/solarData.js';
import { assert, eq, near, truthy } from '../lib/helpers.mjs';

/**
 * فحوصات البيانات — بتشتغل من غير متصفح، لأنها بتستورد نفس ملفات المشروع.
 * الهدف: نفس رقم القطر ما يتكررش في مكانين بقيمتين مختلفتين من غير ما حد ياخد باله.
 */

// أرقام من ورقة حقائق NASA NSSDCA (Planetary Fact Sheet — Metric):
// عمود "Volumetric mean radius (km)"، والأرض 6371 كم.
const MEAN_RADIUS_KM = {
  sun: 695700,
  mercury: 2439.7,
  venus: 6051.8,
  earth: 6371.0,
  mars: 3389.5,
  jupiter: 69911,
  saturn: 58232,
  uranus: 25362,
  neptune: 24622,
};

// الأجسام اللي القطر الاستوائي فيها مختلف بشكل ملموس عن متوسط نصف القطر (العمالقة الغازية).
const EQUATORIAL_DIFFERS = ['jupiter', 'saturn', 'uranus', 'neptune'];

const digits = (s) => Number(String(s).replace(/[^\d.]/g, ''));

const diaOf = (b) => b.dia;
const bodiesByKey = new Map(BODIES.map((b) => [b.key, b]));

function factRow(key, prefix) {
  const rows = FACTS[key].rows;
  const row = rows.find(([k]) => k.startsWith(prefix));
  truthy(row, `مفيش صف "${prefix}" في بطاقة ${key}`);
  return row[1];
}

export const dataChecks = [
  {
    id: 'V01',
    name: 'نص القطر في stationFacts مطابق لرقم dia في compareMode (9 أجسام)',
    async run() {
      const checked = [];
      for (const b of BODIES) {
        if (b.sun) {
          // الشمس في البطاقة نصف قطر مش قطر
          const r = digits(factRow('sun', 'نصف القطر'));
          eq(r * 2, diaOf(b), `قطر الشمس (نصف القطر × 2) مقابل BODIES.sun.dia`);
        } else {
          const d = digits(factRow(b.key, 'القطر'));
          eq(d, diaOf(b), `قطر ${b.key} في البطاقة مقابل BODIES`);
        }
        checked.push(b.key);
      }
      eq(checked.length, 9, 'عدد الأجسام المفحوصة');
    },
  },
  {
    id: 'V02',
    name: 'TRUE_RADII = متوسط نصف القطر الحجمي (NASA) ÷ 6371',
    async run() {
      for (const [key, mean] of Object.entries(MEAN_RADIUS_KM)) {
        const expected = mean / UNIT_KM;
        near(TRUE_RADII[key], expected, 0.01, `نسبة ${key}`);
      }
    },
  },
  {
    id: 'V03',
    name: 'الفرق بين قطر compareMode ونسب TRUE_RADII محصور في العمالقة الغازية (فرق أساس معروف)',
    async run() {
      const over = [];
      for (const b of BODIES) {
        const equatorialRatio = diaOf(b) / 2 / UNIT_KM;
        const gap = Math.abs(equatorialRatio - TRUE_RADII[b.key]) / TRUE_RADII[b.key];
        if (gap > 0.005) {
          over.push(b.key);
          assert(
            gap < 0.04,
            `فرق ${b.key} بين القطر الاستوائي ومتوسط نصف القطر طلع ${(gap * 100).toFixed(2)}% وده أكبر من المتوقع`
          );
        }
      }
      eq(
        over.join(','),
        EQUATORIAL_DIFFERS.join(','),
        'الأجسام اللي فيها فرق أساس (استوائي مقابل متوسط) لازم تكون العمالقة الغازية بس'
      );
    },
  },
  {
    id: 'V04',
    name: 'ORDER / FACTS / TELEMETRY / DOTS / BODIES كلهم بنفس الـ9 مفاتيح، وألوان الـHUD مطابقة',
    async run() {
      const keys = [...ORDER].sort().join(',');
      eq(Object.keys(FACTS).sort().join(','), keys, 'FACTS مقابل ORDER');
      eq(Object.keys(TELEMETRY).sort().join(','), keys, 'TELEMETRY مقابل ORDER');
      eq(Object.keys(DOTS).sort().join(','), keys, 'DOTS مقابل ORDER');
      eq(BODIES.map((b) => b.key).sort().join(','), keys, 'BODIES مقابل ORDER');
      for (const b of BODIES) {
        const hex = '#' + b.color.toString(16).padStart(6, '0');
        eq(DOTS[b.key].toLowerCase(), hex, `لون ${b.key} في الـHUD مقابل compareMode`);
      }
    },
  },
  {
    id: 'V05',
    name: 'كل بطاقة ليها مصدر معروف، وكل مصدر ليه رابط https',
    async run() {
      for (const key of ORDER) {
        const src = FACTS[key].source;
        truthy(SOURCES[src], `مصدر غير معروف في بطاقة ${key}: ${src}`);
        assert(SOURCES[src].url.startsWith('https://'), `رابط مصدر ${src} مش https`);
      }
      eq(Object.keys(SOURCES).length, 2, 'عدد المصادر');
    },
  },
  {
    id: 'V06',
    name: 'كل بطاقة فيها 6 أرقام على الأقل و8 لحد أقصى، ومفيش صف فاضي',
    async run() {
      for (const key of ORDER) {
        const rows = FACTS[key].rows;
        assert(rows.length >= 6 && rows.length <= 8, `عدد أرقام بطاقة ${key}: ${rows.length}`);
        for (const [k, v] of rows) {
          truthy(k && v, `صف فاضي في بطاقة ${key}`);
        }
      }
    },
  },
];
