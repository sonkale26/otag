/* Minik Zıtlar: zıt kavram çiftleri, etkinlikler ve oyunun söylediği bütün cümleler.
   Oyun (index.html) ve ses üretim betiği (araclar/ses-uret.py) bu dosyayı okur.
   Bir cümleyi değiştirirsen sesleri yeniden üret; kaydı olmayan cümle cihazın konuşma sesiyle okunur.
   Ses Minik İngilizce, Çiftlik ve İngilizce 2 ile aynı kadın sesidir (Kokoro af_heart, hız .80); aynı yazılmış cümleler
   ortak önbellekten gelir. Yalnız İngilizce ses var; Türkçe açıklamalar ebeveyn alanında yazılıdır.
   Bilerek domuz ve türevi içerik yok; yiyecek/içecek olarak su; ağlama yok. Yeni içerik eklerken de böyle kalmalı.
   Bir kelime sorulmadan önce mutlaka söylenir (kart adlandırılır, sonra istenir). */
(function (root) {
'use strict';

const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* Etkinlikler (ana sayfa sırası). rounds: üstteki yıldız sayısı. */
const ACTS = [
  { id:'puzzle', en:'Puzzle',       say:"Let's make a puzzle!", c:'#ff8a3d', rounds:5 },
  { id:'which',  en:'Show me',      say:'Show me!',             c:'#2f7cf6', rounds:5 },
  { id:'switch', en:'Switch it!',   say:"Let's switch it!",     c:'#ffb400', rounds:5 },
  { id:'sort',   en:'Big or small?', say:'Big or small?',       c:'#33b84a', rounds:6 },
  { id:'memory', en:'Find pairs',   say:"Let's find pairs!",    c:'#8e5bd8', rounds:3 },
  { id:'move',   en:'Move with me', say:'Move with me!',        c:'#ff6fae', rounds:4 },
];

/* Zıt çiftleri. Her kelimenin kart resmi zit-ciz.js PIC tablosundadır.
   name: kart söylenince, sent: tanıtma cümlesi, find: yapbozda istenince, show: Show me'de istenince. */
const W = (w, sent) => ({ w, name:Cap(w) + '!', sent, find:`Find ${w}!`, show:`Show me ${w}!` });
const P = (a, b) => ({ kind:'pair', id:a.w, a, b, both:`${Cap(a.w)} and ${b.w}!`, en:`${a.w} / ${b.w}` });
const PAIRS = [
  P(W('big', 'The elephant is big.'),  W('small', 'The mouse is small.')),
  P(W('tall', 'The flower is tall.'),  W('short', 'The flower is short.')),
  P(W('hot', 'The sun is hot.'),       W('cold', 'The snowman is cold.')),
  P(W('up', 'The balloon is up.'),     W('down', 'The balloon is down.')),
  P(W('in', 'The cat is in the box.'), W('out', 'The cat is out of the box.')),
  P(W('open', 'The door is open.'),    W('closed', 'The door is closed.')),
  P(W('on', 'The light is on.'),       W('off', 'The light is off.')),
  P(W('day', 'It is day.'),            W('night', 'It is night.')),
  P(W('full', 'The glass is full.'),   W('empty', 'The glass is empty.')),
  P(W('wet', 'The dog is wet.'),       W('dry', 'The dog is dry.')),
  P(W('fast', 'The rabbit is fast.'),  W('slow', 'The turtle is slow.')),
  P(W('awake', 'The bear is awake.'),  W('asleep', 'The bear is asleep.')),
];
const PAIR = {}; PAIRS.forEach(p => { PAIR[p.id] = p; });
/* Bir kelimenin (big, small …) çifti ve tarafı. */
const WORD = {}; PAIRS.forEach(p => { WORD[p.a.w] = { p, s:p.a, o:p.b }; WORD[p.b.w] = { p, s:p.b, o:p.a }; });

/* Switch it!: dokununca durum değişir. a: ilk kelime (on), b: ikinci (off); başlangıç durumu b'dir.
   askA/askB: "Turn it on!" gibi istek. */
const SW = (id, pair, intro, askA, askB) => ({ kind:'switch', id, pair, intro, askA, askB });
const SWITCH = [
  SW('lamp',    'on',    'Look, a lamp!',       'Turn it on!',      'Turn it off!'),
  SW('door',    'open',  'Look, a door!',       'Open the door!',   'Close the door!'),
  SW('balloon', 'up',    'Look, a balloon!',    'Balloon up!',      'Balloon down!'),
  SW('cat',     'in',    'Look, a cat!',        'Put the cat in!',  'Take the cat out!'),
  SW('glass',   'full',  'Look, a glass!',      'Fill it up!',      'Drink the water!'),
  SW('bear',    'awake', 'Look, the bear!',     'Wake up, bear!',   'Go to sleep, bear!'),
  SW('sky',     'day',   'Look at the sky!',    'Make it day!',     'Make it night!'),
];

/* Big or small?: eşya büyük ya da küçük gelir, doğru kutuya gider. art: ayi.js ART adı. */
const T = (id, en) => ({ kind:'toy', id, en, art:id, big:`A big ${en}!`, small:`A small ${en}!`, name:`${/^[aeiou]/.test(en) ? 'An' : 'A'} ${en}!` });
const TOYS = [T('ball', 'ball'), T('car', 'car'), T('apple', 'apple'), T('duck', 'duck'), T('block', 'block'), T('book', 'book'), T('hat', 'hat'), T('cup', 'cup')];

/* Move with me: ayı iki zıt hareketi gösterir, sonra çocukla birlikte yapar. set: ayının duruşu. */
const MV = (id, a, b, both) => ({ kind:'move', id, a, b, both });
const MOVES = [
  MV('hands', { say:'Hands up!', set:{ pose:'up' } },            { say:'Hands down!', set:{ pose:null } },         'Up and down!'),
  MV('stand', { say:'Stand up!', set:{ pose:null } },            { say:'Sit down!', set:{ pose:'sit' } },          'Stand up, sit down!'),
  MV('run',   { say:'Run fast!', set:{ pose:'run' }, spd:'fast' }, { say:'Run slow.', set:{ pose:'run' }, spd:'slow' }, 'Fast and slow!'),
  MV('clap',  { say:'Clap loud!', set:{ pose:'clap' }, loud:true }, { say:'Clap quietly.', set:{ pose:'clap' }, loud:false }, 'Loud and quiet!'),
  MV('eyes',  { say:'Open your eyes!', set:{ face:'happy' } },   { say:'Close your eyes.', set:{ face:'sleep' } }, 'Open and closed!'),
  MV('size',  { say:'Big like an elephant!', set:{ pose:'stretch' }, grow:true }, { say:'Small like a mouse!', set:{ pose:'sit' }, grow:false }, 'Big and small!'),
];

const PRAISE = ['Yes!', 'Good job!', 'Great!', 'You did it!', 'Well done!'];

/* Çıkartmalar: üç raf. */
const SHELVES = [
  { id:'pairs', en:'Opposites' },
  { id:'toys',  en:'Big and small' },
  { id:'moves', en:'Bear moves' },
];
const STICKERS = [
  ...PAIRS.map(p => ({ id:'pairs:' + p.id, shelf:'pairs', pair:p.id, say:p.both })),
  ...TOYS.map(t => ({ id:'toys:' + t.id, shelf:'toys', toy:t.id, say:t.name })),
  ...MOVES.map(m => ({ id:'moves:' + m.id, shelf:'moves', move:m.id, say:m.a.say })),
];

const SAY = {
  hello:'Hello! Let\'s play opposites!',
  test:'Big and small!',
  act:a => a.say,
  yourTurn:'Your turn!',
  where:'Where does it go?',
  bigBox:'Big box!', smallBox:'Small box!',
  inBig:'In the big box!', inSmall:'In the small box!',
  boxIs:big => big ? 'This box is big.' : 'This box is small.',
  tapCard:'Tap a card!',
  didIt:'You did it!',
  hereSticker:'Here is a sticker!',
  myStickers:'My stickers!',
  bye:'Bye-bye! See you soon!',
};

/* Kayda alınacak bütün cümleler (araclar/ses-uret.py ve ebeveyn alanındaki liste). */
function allPhrases() {
  const out = [], seen = new Set();
  const add = t => { if (t && !seen.has(t)) { seen.add(t); out.push({ lang:'en', t }); } };
  Object.values(SAY).forEach(v => { if (typeof v === 'string') add(v); });
  [true, false].forEach(b => add(SAY.boxIs(b)));
  ACTS.forEach(a => add(a.say));
  PAIRS.forEach(p => { [p.a, p.b].forEach(s => { add(s.name); add(s.sent); add(s.find); add(s.show); }); add(p.both); });
  SWITCH.forEach(s => { add(s.intro); add(s.askA); add(s.askB); });
  TOYS.forEach(t => { add(t.big); add(t.small); add(t.name); });
  MOVES.forEach(m => { add(m.a.say); add(m.b.say); add(m.both); });
  PRAISE.forEach(add);
  STICKERS.forEach(s => add(s.say));
  return out;
}

root.MINIKZ = { ACTS, PAIRS, PAIR, WORD, SWITCH, TOYS, MOVES, PRAISE, SHELVES, STICKERS, SAY, Cap, allPhrases };
})(typeof window !== 'undefined' ? window : globalThis);
