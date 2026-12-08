/* Minik Çiftlik: hayvanlar, yiyecekler, renkler ve oyunun söylediği tüm cümleler.
   Oyun (index.html) ve ses üretim betiği (araclar/ses-uret.py) bu dosyayı okur.
   Bir cümleyi değiştirirsen sesleri yeniden üret; kaydı olmayan cümle cihazın konuşma sesiyle okunur.
   Metinler Minik İngilizce ile aynı yazıldıysa (ör. "Cow!", "Moo!", "Yum yum!") onun ses kaydı yeniden kullanılır. */
(function (root) {
'use strict';

const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const article = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

/* food: hayvanın istediği yiyecek (FOODS.id). snd: Minik İngilizce'dekiyle aynı yazılmış sesler (ortak kayıt). */
const A = (en, e, snd, food) => ({ kind:'animal', id:en, en, e, snd, food });
/* Bilerek domuz ve türevi içerik (hayvan, ses, yiyecek, resim) yok; yeni hayvan eklerken de eklenmemeli. */
const ANIMALS = [
  A('cow', '🐮', 'Moo!', 'grass'),            A('sheep', '🐑', 'Baa, baa!', 'grass'),
  A('chicken', '🐔', 'Cluck cluck!', 'corn'), A('duck', '🦆', 'Quack quack!', 'bread'),
  A('horse', '🐴', 'Neigh!', 'carrot'),       A('dog', '🐶', 'Woof woof!', 'bone'),
  A('cat', '🐱', 'Meow!', 'fish'),            A('rabbit', '🐰', 'Hop hop!', 'carrot'),
  A('goat', '🐐', 'Maa, maa!', 'apple'),      A('turkey', '🦃', 'Gobble gobble!', 'corn'),
  A('mouse', '🐭', 'Squeak squeak!', 'cheese'),
];

/* art:'grass' olanın emojisi yok; index.html içinde çizilir. */
const F = (en, e) => ({ kind:'food', id:en, en, e });
const FOODS = [
  F('apple', '🍎'), F('carrot', '🥕'), F('corn', '🌽'), F('bread', '🍞'),
  F('bone', '🦴'), F('fish', '🐟'), F('cheese', '🧀'), { kind:'food', id:'grass', en:'grass', art:'grass' },
];

/* Traktör renkleri (hex: gövde, dark: çatı ve gölge). */
const C = (en, hex, dark) => ({ kind:'color', id:en, en, hex, dark });
const COLORS = [
  C('red', '#ef3b36', '#b8231f'), C('blue', '#2f7cf6', '#1f58b8'), C('green', '#33b84a', '#23852f'),
  C('yellow', '#ffc82e', '#c9961a'), C('orange', '#ff8a1f', '#c76210'),
];

/* Bahçe: tohum ekilir, sulanır, güneş çıkar, bitki büyür. pull: havuç gibi topraktan çekilir. */
const PL = (en, found, more, pull) => ({ kind:'plant', id:en, en, found, more, pull:!!pull });
const PLANTS = [
  PL('carrot', 'A carrot!', 'Yum yum!', true), PL('flower', 'A flower!', 'So pretty!'), PL('pumpkin', 'A big pumpkin!', 'Wow!'),
];

/* Sayma: nesneler tek tek sepete (ördekler gölete) gider, her biri yavaşça sayılır. Turlar 3, 4, 5 nesneyle. */
const NUMW = ['one', 'two', 'three', 'four', 'five'];
const NUMBERS = NUMW.map((w, i) => ({ kind:'number', id:String(i + 1), en:w, n:i + 1 }));
const TH = (en, snd) => ({ kind:'thing', id:en, en, snd });
const THINGS = [TH('eggs', 'Cluck cluck!'), TH('apples', 'Yum yum!'), TH('ducks', 'Quack quack!')];
const COUNTS = [3, 4, 5];

/* Etkinlikler: rounds = tur sayısı (üstteki yıldızlar). */
const ACTS = [
  { id:'feed',   en:'Feed',        say:'Feed the animals!',  c:'#ff6b57', rounds:4 },
  { id:'peek',   en:'Peekaboo',    say:'Peekaboo!',          c:'#e4524a', rounds:3 },
  { id:'go',     en:'Go!',         say:'Go, tractor, go!',   c:'#33b84a', rounds:3 },
  { id:'night',  en:'Night night', say:'Night night!',       c:'#4a5bb8', rounds:4 },
  { id:'garden', en:'Garden',      say:"Let's plant a seed!", c:'#7cc242', rounds:3 },
  { id:'count',  en:'Count',       say:"Let's count!",       c:'#ffb43c', rounds:3 },
];

const PRAISE = ['Yay!', 'Great job!', 'Well done!', 'You found it!', 'Super!', 'Hooray!', 'Good job!'];

/* Çıkartmalar: hayvanlar (Feed, Peekaboo ve Go'dan), traktörler (Go'dan), gece (Night night'tan), bahçe (Garden'dan), sayma (Count'tan). */
const SHELVES = [
  { id:'animals',  en:'Animals',  icon:'🐮' },
  { id:'tractors', en:'Tractors', icon:'🚜' },
  { id:'night',    en:'Night',    icon:'🌙' },
  { id:'garden',   en:'Garden',   icon:'🌻' },
  { id:'count',    en:'Count',    icon:'🧺' },
];
const STICKERS = [
  ...ANIMALS.map(a => ({ id:'animal:' + a.id, shelf:'animals', kind:'animal', ref:a, say:Cap(article(a.en)) + '!', snd:a.snd })),
  ...COLORS.map(c => ({ id:'tractor:' + c.id, shelf:'tractors', kind:'tractor', ref:c, say:Cap(article(c.en)) + ' tractor!' })),
  { id:'night:moon', shelf:'night', kind:'emoji', e:'🌙', say:'The moon!' },
  { id:'night:star', shelf:'night', kind:'emoji', e:'⭐', say:'A star!' },
  ...PLANTS.map(p => ({ id:'garden:' + p.id, shelf:'garden', kind:'plant', ref:p, say:p.found })),
  ...THINGS.map(t => ({ id:'count:' + t.id, shelf:'count', kind:'thing', ref:t, say:Cap(t.en) + '!', snd:t.snd })),
];

/* Her giriş söylenecek cümle ya da parçadır; her parça ayrı bir ses kaydıdır. */
const SAY = {
  hello: 'Hello! Welcome to the farm!',
  didIt: 'Yay! You did it!',
  hereSticker: 'Here is your sticker.',
  myStickers: 'My stickers!',
  bye: 'Bye-bye! Time to rest.',
  testCow: 'Where is the cow?',
  name: it => Cap(it.en) + '!',                       // "Cow!", "Apple!"
  act: a => a.say,
  // Feed
  hungry: "I'm hungry!",
  please: f => Cap(f.en) + ', please!',
  yum: 'Yum yum!',
  thanks: 'Thank you!',
  // Peekaboo
  open: 'Open the door!',
  peekaboo: 'Peekaboo!',
  where: a => `Where is the ${a.en}?`,
  wrong: a => `That's ${article(a.en)}.`,
  // Go
  tractor: c => Cap(article(c.en)) + ' tractor!',     // "A red tractor!", "An orange tractor!"
  letsGo: "Let's go!",
  go: 'Go!',
  stop: 'Stop!',
  hi: a => `Hello, ${a.en}!`,
  // Night night
  sleepy: 'Time to sleep!',
  shh: 'Shh!',
  nightNight: a => `Night night, ${a.en}.`,
  goodNight: 'Good night!',
  // Garden
  grow: p => `Let's grow ${article(p.en)}!`,
  plant: 'Plant the seed!',
  water: 'Water, please!',
  splash: 'Splash, splash!',
  sun: 'Sun, please!',
  growing: 'Grow, grow, grow!',
  pull: 'Pull, pull!',
  look: 'Look!',
  found: p => p.found,
  more: p => p.more,
  // Count
  countThe: t => `Let's count the ${t.en}!`,
  num: n => Cap(NUMW[n - 1]) + '!',                   // "One!" … "Five!"
  total: (n, t) => `${Cap(NUMW[n - 1])} ${t.en}!`,    // "Three eggs!"
  sticker: s => s.say,
};

/* Oyunun söyleyebileceği bütün parçalar: [{t, lang}] (tekrarsız). */
function allPhrases() {
  const out = new Map();
  const add = (t, lang = 'en') => { if (t && !out.has(lang + '|' + t)) out.set(lang + '|' + t, { t, lang }); };
  [SAY.hello, SAY.didIt, SAY.hereSticker, SAY.myStickers, SAY.bye, SAY.testCow, SAY.hungry, SAY.yum, SAY.thanks,
   SAY.open, SAY.peekaboo, SAY.letsGo, SAY.go, SAY.stop, SAY.sleepy, SAY.shh, SAY.goodNight].forEach(t => add(t));
  PRAISE.forEach(t => add(t));
  ACTS.forEach(a => add(SAY.act(a)));
  ANIMALS.forEach(a => {
    [SAY.name(a), a.snd, SAY.where(a), SAY.wrong(a), SAY.hi(a), SAY.nightNight(a)].forEach(t => add(t));
  });
  FOODS.forEach(f => { add(SAY.name(f)); add(SAY.please(f)); });
  COLORS.forEach(c => add(SAY.tractor(c)));
  [SAY.plant, SAY.water, SAY.splash, SAY.sun, SAY.growing, SAY.pull, SAY.look].forEach(t => add(t));
  PLANTS.forEach(p => { add(SAY.grow(p)); add(SAY.found(p)); add(SAY.more(p)); });
  THINGS.forEach(t => { add(SAY.countThe(t)); add(t.snd); COUNTS.forEach(n => add(SAY.total(n, t))); });
  NUMBERS.forEach(x => add(SAY.num(x.n)));
  STICKERS.forEach(s => add(SAY.sticker(s)));
  return [...out.values()];
}

root.CIFTLIK = { ANIMALS, FOODS, COLORS, PLANTS, NUMBERS, THINGS, COUNTS, ACTS, PRAISE, SHELVES, STICKERS, SAY, Cap, article, allPhrases };
})(typeof window !== 'undefined' ? window : globalThis);
