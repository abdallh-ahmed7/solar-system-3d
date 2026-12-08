/**
 * interiorData.js — طبقات الكواكب الداخلية للمرحلة 5 (تشريح الكوكب)
 * ------------------------------------------------------------------
 * الأرقام كلها من صفحات NASA الرسمية (المصدر مكتوب مع كل كوكب وبيظهر على الشاشة).
 * النِسَب (outer) محسوبة من الأرقام المنشورة ÷ نصف قطر الكوكب.
 * الكواكب اللي NASA ما نشرتش لها أرقام (الزهرة، زحل، أورانوس، نبتون) مكتوب عليها
 * "توصيف تركيبي" من غير أي رقم مخترع.
 */

const R = {
  mercury: 2440,
  venus: 6052,
  earth: 6371,
  mars: 3390,
  jupiter: 69911,
  saturn: 58232,
  uranus: 25362,
  neptune: 24622,
};

export const INTERIOR = {
  mercury: {
    src: { label: 'NASA — Mercury Facts', url: 'https://science.nasa.gov/mercury/facts/' },
    note: 'اللب المعدني نصف قطره ~2,074 كم = 85% من نصف قطر الكوكب، والقشرة+الوشاح ~400 كم.',
    layers: [
      { name: 'اللب المعدني', outer: 0.85, note: 'نصف القطر 2,074 كم · جزء منه سائل', color: '#ff9a3c', emissive: 0.85 },
      { name: 'الوشاح والقشرة', outer: 1.0, note: 'السُمك ~400 كم', color: '#8c8378', emissive: 0 },
    ],
  },
  venus: {
    src: { label: 'NASA — Venus Facts', url: 'https://science.nasa.gov/venus/facts/' },
    note: 'NASA: التركيب مشابه جدًا للأرض (لب حديدي، وشاح صخري، قشرة رقيقة) — بدون أرقام سُمك منشورة.',
    layers: [
      { name: 'اللب الحديدي', outer: 0.5, note: 'تركيب مشابه للأرض', color: '#ffa347', emissive: 0.7 },
      { name: 'الوشاح الصخري', outer: 0.94, note: 'صخور ساخنة', color: '#7a4a2c', emissive: 0 },
      { name: 'القشرة', outer: 1.0, note: 'قشرة رقيقة', color: '#c9a06a', emissive: 0 },
    ],
  },
  earth: {
    src: { label: 'NASA — Facts About Earth', url: 'https://science.nasa.gov/earth/facts/' },
    note: 'اللب الداخلي صلب (حديد ونيكل) ونصف قطره 1,221 كم، واللب الخارجي سُمكه ~2,300 كم، والوشاح ~2,900 كم، والقشرة ~30 كم في البر و~5 كم تحت المحيط.',
    layers: [
      { name: 'اللب الداخلي', outer: 0.192, note: 'نصف القطر 1,221 كم · صلب · حتى 5,400 °م', color: '#fff3cf', emissive: 1 },
      { name: 'اللب الخارجي', outer: 0.553, note: 'السُمك ~2,300 كم · حديد ونيكل سائل', color: '#ff9c33', emissive: 0.8 },
      { name: 'الوشاح', outer: 0.995, note: 'السُمك ~2,900 كم · صخور لزجة', color: '#8a3b1d', emissive: 0 },
      { name: 'القشرة', outer: 1.0, note: '~30 كم في البر · ~5 كم تحت المحيط', color: '#4f7fa8', emissive: 0 },
    ],
  },
  mars: {
    src: { label: 'NASA — Mars Facts', url: 'https://science.nasa.gov/mars/facts/' },
    note: 'اللب نصف قطره 1,500–2,100 كم (حديد ونيكل وكبريت)، والوشاح سُمكه 1,240–1,880 كم، والقشرة 10–50 كم.',
    layers: [
      { name: 'اللب', outer: 0.53, note: 'نصف القطر 1,500–2,100 كم · حديد ونيكل وكبريت', color: '#ff8f3c', emissive: 0.7 },
      { name: 'الوشاح', outer: 0.99, note: 'السُمك 1,240–1,880 كم', color: '#7d3b22', emissive: 0 },
      { name: 'القشرة', outer: 1.0, note: 'السُمك 10–50 كم', color: '#b4653a', emissive: 0 },
    ],
  },
  jupiter: {
    src: { label: 'NASA — Jupiter Facts (Juno)', url: 'https://science.nasa.gov/jupiter/jupiter-facts/' },
    note: 'مفيش سطح صلب: غلاف هيدروجين وهيليوم، وتحته هيدروجين سائل، وبعمق يقارب نص نصف القطر بيبقى هيدروجين معدني موصّل، واللب "مخفف" مش صلب (بيانات Juno).',
    layers: [
      { name: 'اللب المخفف', outer: 0.2, note: 'مش صلب ومختلط بالهيدروجين المعدني', color: '#ffb066', emissive: 0.8 },
      { name: 'هيدروجين معدني', outer: 0.78, note: 'على عمق يقارب نصف نصف القطر', color: '#5d6f8f', emissive: 0 },
      { name: 'هيدروجين جزيئي سائل', outer: 0.97, note: 'محيط الهيدروجين السائل', color: '#b98a5e', emissive: 0 },
      { name: 'الغلاف الجوي', outer: 1.0, note: 'هيدروجين وهيليوم + سحب أمونيا وماء', color: '#e2d3b4', emissive: 0 },
    ],
  },
  saturn: {
    src: { label: 'NASA — Saturn Facts', url: 'https://science.nasa.gov/saturn/facts/' },
    note: 'لب صخري معدني محاط بهيدروجين معدني سائل وجو هيدروجين وهيليوم — NASA ما نشرتش أرقام سُمك.',
    layers: [
      { name: 'اللب الصخري', outer: 0.24, note: 'معادن وصخور', color: '#ffb977', emissive: 0.75 },
      { name: 'هيدروجين معدني', outer: 0.8, note: 'سائل موصّل', color: '#6b7890', emissive: 0 },
      { name: 'هيدروجين وهيليوم', outer: 1.0, note: 'الغلاف الخارجي', color: '#c9a878', emissive: 0 },
    ],
  },
  uranus: {
    src: { label: 'NASA — Uranus Facts', url: 'https://science.nasa.gov/uranus/facts/' },
    note: 'أكثر من 80% من الكتلة سائل كثيف من ماء وميثان وأمونيا فوق لب صخري صغير، والحرارة قرب اللب توصل ~4,982 °م.',
    layers: [
      { name: 'اللب الصخري', outer: 0.3, note: 'صغير وصخري · ~4,982 °م قربه', color: '#ffbf8a', emissive: 0.6 },
      { name: 'وشاح جليدي', outer: 0.86, note: 'ماء وميثان وأمونيا · 80%+ من الكتلة', color: '#4f7f8f', emissive: 0 },
      { name: 'الغلاف الجوي', outer: 1.0, note: 'هيدروجين وهيليوم وميثان', color: '#a9dbe4', emissive: 0 },
    ],
  },
  neptune: {
    src: { label: 'NASA — Neptune Facts', url: 'https://science.nasa.gov/neptune/facts/' },
    note: 'جو من هيدروجين وهيليوم وميثان بيتحول تدريجيًا لمياه وجليد سائل فوق لب صخري كتلته قريبة من كتلة الأرض.',
    layers: [
      { name: 'اللب الصخري', outer: 0.28, note: 'كتلته ~كتلة الأرض', color: '#ffc79a', emissive: 0.6 },
      { name: 'مياه وجليد سائل', outer: 0.85, note: 'محيط ماء فائق السخونة تحت ضغط عالي', color: '#2f6f9f', emissive: 0 },
      { name: 'الغلاف الجوي', outer: 1.0, note: 'هيدروجين وهيليوم وميثان', color: '#7fb3e8', emissive: 0 },
    ],
  },
};

export const INTERIOR_RADII = R;
