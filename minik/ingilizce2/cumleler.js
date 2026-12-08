/* Minik İngilizce 2: fiiller, eşyalar, kısa cümleler ve oyunun söylediği bütün cümleler.
   Oyun (index.html) ve ses üretim betiği (araclar/ses-uret.py) bu dosyayı okur.
   Bir cümleyi değiştirirsen sesleri yeniden üret; kaydı olmayan cümle cihazın konuşma sesiyle okunur.
   Sesler Minik İngilizce ve Minik Çiftlik ile aynı kadın sesidir (Kokoro af_heart, hız .80); aynı yazılmış cümleler
   ("Yum yum!", "Thank you!") ortak önbellekten gelir. Yalnız İngilizce ses var; Türkçe açıklamalar ebeveyn alanında yazılıdır.
   Bilerek domuz ve türevi içerik (hayvan, ses, yiyecek, resim) yok; yeni içerik eklerken de eklenmemeli. */
(function (root) {
'use strict';

const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const article = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

/* Etkinlikler (ana sayfa sırası). rounds: üstteki yıldız sayısı. */
const ACTS = [
  { id:'verbs',  en:'Do it!',    say:"Let's move!",            c:'#ff8a3d', rounds:6 },
  { id:'day',    en:'My day',    say:'Good morning!',          c:'#ffb400', rounds:5 },
  { id:'words',  en:'My things', say:'Look at my things!',     c:'#ff9f43', rounds:5, shelf:'things' },
  { id:'things', en:'Give & put', say:"Let's play with toys!", c:'#2f7cf6', rounds:4 },
  { id:'talk',   en:'Baby talk', say:"Let's talk!",            c:'#ff6fae', rounds:4 },
  { id:'feel',   en:'Feelings',  say:'How does the bear feel?', c:'#8e5bd8', rounds:4 },
  { id:'opp',    en:'Opposites', say:'Big and small!',         c:'#33b84a', rounds:4 },
  { id:'dress',  en:'Dress up',  say:"What's the weather?",    c:'#3d97ec', rounds:3 },
  { id:'bath',   en:'Bath time', say:'Bath time!',             c:'#27b3c4', rounds:6 },
];

/* Fiiller: ayı canlandırır. cmd: buyruk, chant: hareket sırasında, ing: -ing biçimi (The bear is jumping.). */
const V = (en, ing, cmd, chant) => ({ kind:'verb', id:en, en, ing, cmd, chant });
const VERBS = [
  V('jump',  'jumping',  'Jump!',           'Jump, jump, jump!'),
  V('clap',  'clapping', 'Clap your hands!', 'Clap, clap, clap!'),
  V('run',   'running',  'Run!',            'Run, run, run!'),
  V('dance', 'dancing',  'Dance!',          'Dance, dance, dance!'),
  V('sing',  'singing',  'Sing!',           'La, la, la!'),
  V('eat',   'eating',   'Eat!',            'Yum, yum, yum!'),
  V('drink', 'drinking', 'Drink!',          'Gulp, gulp, gulp!'),
  V('sleep', 'sleeping', 'Sleep!',          'Night night.'),
  V('kick',  'kicking',  'Kick the ball!',  'Kick!'),
  V('throw', 'throwing', 'Throw the ball!', 'Throw!'),
  V('wave',  'waving',   'Wave bye-bye!',   'Bye-bye!'),
  V('sit',   'sitting',  'Sit down!',       'Sit down!'),
];

/* Günüm: her oturumda uyanma + aradaki işlerden rastgele üçü (günün sırasıyla, ord) + uyku.
   ask: yönerge, chant: iş yapılırken, done: bitince. */
const D = (id, en, ord, ask, chant, done) => ({ kind:'day', id, en, ord, ask, chant, done });
const DAY = [
  D('wake',  'wake up',   0, 'Wake up, bear!',      'Good morning!',        'Good morning, sun!'),
  D('wash',  'wash',      1, 'Wash your hands.',    'Wash, wash, wash!',    'Clean hands!'),
  D('eat',   'breakfast', 2, 'Eat your breakfast.', 'Yum, yum, yum!',       'All done!'),
  D('water', 'water',     3, 'Drink your water.',   'Gulp, gulp, gulp!',    'All gone!'),
  D('brush', 'brush',     4, 'Brush your teeth.',   'Brush, brush, brush!', 'Clean teeth!'),
  D('comb',  'comb',      5, 'Comb your hair.',     'Comb, comb, comb!',    'Nice hair!'),
  D('shoes', 'shoes',     6, 'Put on your shoes.',  'One shoe, two shoes!', "Let's go!"),
  D('tidy',  'tidy up',   7, 'Tidy up your toys.',  'In the box!',          'All tidy!'),
  D('book',  'book',      8, "Let's read a book.",  'Story time!',          'The end!'),
  D('bed',   'bed',       9, 'Time for bed.',       'Night night, bear.',   'Shh!'),
];
const DAY_FIRST = 'wake', DAY_LAST = 'bed';

/* Eşyalar (Things): "I want the ball!" ve yerler (in / on / under). */
/* use: My things etkinliğinde ayı eşyayı kullanırken söylenen. Telefon bilerek yok (ebeveyn isteği: çocuğu ekrandan/telefondan uzak tutmak). */
const T = (en, use) => ({ kind:'thing', id:en, en, use });
const THINGS = [
  T('ball', 'Throw the ball!'), T('block', 'Build a tower!'), T('car', 'Vroom, vroom!'), T('crayon', "Let's draw!"), T('book', 'Read the book.'),
  T('cup', 'Drink from the cup.'), T('spoon', 'Eat with the spoon.'), T('shoe', 'Put on your shoes.'), T('sock', 'Put on your socks.'),
  T('hat', 'Put on your hat.'), T('pillow', 'Time to sleep.'), T('toothbrush', 'Brush your teeth.'), T('umbrella', 'Open the umbrella!'),
  T('drum', 'Bang the drum!'), T('balloon', 'Hold the balloon.'), T('scarf', 'Put on your scarf.'), T('bag', 'Put on your bag.'),
  T('chair', 'Sit on the chair.'), T('comb', 'Comb your hair.'), T('towel', 'Dry, dry, dry!'), T('blanket', 'Snuggle up!'),
];
/* Ayıya verilemeyecek kadar büyük eşyalar Give & put'ta istenmez. */
const NO_GIVE = ['chair'];
const PLACES = [
  { kind:'place', id:'in',    en:'in',    where:'the box',   short:'In the box!' },
  { kind:'place', id:'on',    en:'on',    where:'the table', short:'On the table!' },
  { kind:'place', id:'under', en:'under', where:'the table', short:'Under the table!' },
];
const PUT_THINGS = ['ball', 'book', 'cup', 'shoe', 'block', 'car'];   // yer turlarında kullanılan eşyalar

/* Bebek cümleleri: küçük bir durum, ayı cümleyi söyler, çocuk dokununca olur. */
const TALK = [
  { kind:'talk', id:'more',  en:'More, please!',    lines:['The apple is all gone.', 'More, please!', 'Here you go!', 'Thank you!'] },
  { kind:'talk', id:'done',  en:'All done!',        lines:['Yum yum!', 'All done!', 'Good job!'] },
  { kind:'talk', id:'up',    en:'Up, please!',      lines:['The bear wants to go up.', 'Up, please!', 'Wheee!', 'Thank you!'] },
  { kind:'talk', id:'help',  en:'Help me, please!', lines:['The box is stuck.', 'Help me, please!', 'It is open!', 'Thank you!'] },
  { kind:'talk', id:'uhoh',  en:'Uh-oh!',           lines:['Uh-oh!', 'The cup fell down.', 'Pick it up, please!', 'Thank you!'] },
  { kind:'talk', id:'turn',  en:'My turn!',         lines:["Let's build a tower!", 'My turn!', 'Your turn!', 'A big tower!'] },
  { kind:'talk', id:'door',  en:'Hello!',           lines:['Knock, knock!', 'Hello!', 'Bye-bye!'] },
];

/* Duygular: ayı bir duyguyu gösterir, çocuk yardım eder, ayı mutlu olur. */
const F = (en, is, fix, done) => ({ kind:'feel', id:en, en, is, fix, done });
const FEELINGS = [
  F('sad',    'The bear is sad.',          'Give him a hug!',      'Now he is happy!'),
  F('hungry', 'The bear is hungry.',       'Give him an apple!',   'Yum! Now he is happy!'),
  F('sleepy', 'The bear is sleepy.',       'Give him a pillow!',   'Night night.'),
  F('hurt',   'Ouch! The bear is hurt.',   'Give him a bandage!',  'All better!'),
  F('cold',   'Brrr! The bear is cold.',   'Give him a blanket!',  'Warm and happy!'),
];
const HAPPY = { kind:'feel', id:'happy', en:'happy' };

/* Zıtlar: dokununca değişen bir nesne (ya da iki nesneden biri). */
const OPPOSITES = [
  { kind:'opp', id:'big',  a:'Big!',      b:'Small!',     intro:'A balloon!',     askA:'Make it big!',   askB:'Make it small!' },
  { kind:'opp', id:'up',   a:'Hands up!', b:'Hands down!', intro:'Hands up!',     askA:'Hands up!',      askB:'Hands down!' },
  { kind:'opp', id:'open', a:'Open!', b:'Closed!', intro:'A box!', askA:'Open the box!',  askB:'Close the box!' },
  { kind:'opp', id:'on',   a:'On!',       b:'Off!',       intro:'A lamp!',        askA:'Turn it on!',    askB:'Turn it off!' },
  { kind:'opp', id:'hot',  a:'Hot!',      b:'Cold!',      intro:'Hot and cold!',  askA:'Which one is hot?', askB:'Which one is cold?' },
];
const OPP_EXTRA = ['Blow, blow!', 'Brrr!', 'Yes!'];

/* Giyinme ve hava. put: giyerken söylenen; name: dokununca adı. */
const C = (id, name, put) => ({ kind:'clothes', id, en:name, name, put });
const CLOTHES = {
  sunhat:     C('sunhat',     'A sun hat!',    'Put on your sun hat.'),
  sunglasses: C('sunglasses', 'Sunglasses!',   'Put on your sunglasses.'),
  raincoat:   C('raincoat',   'A raincoat!',   'Put on your raincoat.'),
  boots:      C('boots',      'Boots!',        'Put on your boots.'),
  umbrella:   C('umbrella',   'An umbrella!',  'Take your umbrella.'),
  coat:       C('coat',       'A coat!',       'Put on your coat.'),
  beanie:     C('beanie',     'A warm hat!',   'Put on your warm hat.'),
  scarf:      C('scarf',      'A scarf!',      'Put on your scarf.'),
};
const WEATHER = [
  { kind:'weather', id:'sunny', en:'sunny',   is:"It's sunny!",   feel:"It's hot!",  items:['sunhat', 'sunglasses'],          done:"Ready! Let's play!" },
  { kind:'weather', id:'rainy', en:'rainy',   is:"It's raining!", feel:'Splash!',     items:['raincoat', 'boots', 'umbrella'], done:"Ready! Let's go out!" },
  { kind:'weather', id:'snowy', en:'snowy',   is:"It's snowing!", feel:"Brrr! It's cold!", items:['coat', 'beanie', 'scarf'], done:"Ready! Let's play in the snow!" },
];

/* Banyo: sırayla altı adım. body: yıkanan yer. */
const BATH = [
  { kind:'bath', id:'water',   ask:'Turn on the water.', chant:'Splash, splash!' },
  { kind:'bath', id:'bubbles', ask:'Bubbles, please!',   chant:'Bubbles! Pop, pop!' },
  { kind:'bath', id:'head',    ask:'Wash your head.',    chant:'Scrub, scrub!' },
  { kind:'bath', id:'hands',   ask:'Wash your hands.',   chant:'Scrub, scrub!' },
  { kind:'bath', id:'duck',    ask:'Where is the duck?', chant:'Quack quack!' },
  { kind:'bath', id:'towel',   ask:'All clean! Here is your towel.', chant:'Dry, dry, dry!' },
];

const PRAISE = ['Yay!', 'Great job!', 'Well done!', 'Super!', 'Hooray!', 'Good job!'];

/* Çıkartmalar: her etkinliğin kendi rafı. art: ayi.js'deki çizim adı (pose: ayının duruşu). */
const SHELVES = [
  { id:'verbs',  en:'Do it!' }, { id:'day', en:'My day' }, { id:'things', en:'Things' }, { id:'talk', en:'Baby talk' },
  { id:'feel',   en:'Feelings' }, { id:'opp', en:'Opposites' }, { id:'dress', en:'Dress up' }, { id:'bath', en:'Bath time' },
];
const S_ = (shelf, id, art, say, extra = {}) => ({ id:shelf + ':' + id, shelf, art, say, ...extra });
const STICKERS = [
  ...VERBS.map(v => S_('verbs', v.id, null, `The bear is ${v.ing}.`, { pose:v.id })),
  S_('day', 'sun', 'sun', 'The sun!', { src:['wake'] }), S_('day', 'soap', 'soap', 'Soap!', { src:['wash'] }), S_('day', 'bowl', 'bowl', 'Breakfast!', { src:['eat'] }),
  S_('day', 'toothbrush', 'toothbrush', 'A toothbrush!', { src:['brush'] }), S_('day', 'bed', 'bed', 'A bed!', { src:['bed'] }),
  S_('day', 'water', 'glass', 'Water!', { src:['water'] }), S_('day', 'comb', 'comb', 'A comb!', { src:['comb'] }), S_('day', 'shoes', 'shoes', 'Shoes!', { src:['shoes'] }),
  S_('day', 'toys', 'tower', 'Toys!', { src:['tidy'] }), S_('day', 'story', 'book', 'Story time!', { src:['book'] }),
  ...THINGS.map(t => S_('things', t.id, t.id, Cap(article(t.en)) + '!')),
  S_('talk', 'apples', 'fruitbowl', 'Apples!', { src:['more', 'done'] }), S_('talk', 'tower', 'tower', 'A big tower!', { src:['turn'] }),
  S_('talk', 'door', 'door', 'Knock, knock!', { src:['door', 'up'] }), S_('talk', 'giftbox', 'giftbox', 'A box!', { src:['help', 'uhoh'] }),
  ...['happy', 'sad', 'sleepy', 'hungry', 'hurt'].map(f => S_('feel', f, null, Cap(f) + '!', { face:f })),
  S_('opp', 'balloon', 'balloon', 'A balloon!', { src:['big', 'up'] }), S_('opp', 'lamp', 'lamp', 'A lamp!', { src:['on', 'open'] }), S_('opp', 'soup', 'soup', 'Hot!', { src:['hot'] }), S_('opp', 'icecream', 'icecream', 'Cold!', { src:['hot'] }),
  S_('dress', 'sun', 'sunny', "It's sunny!", { src:['sunny'] }), S_('dress', 'rain', 'rainy', "It's raining!", { src:['rainy'] }), S_('dress', 'snow', 'snowy', "It's snowing!", { src:['snowy'] }),
  S_('bath', 'duck', 'duck', 'A duck!'), S_('bath', 'bubbles', 'bubbles', 'Bubbles!'), S_('bath', 'sponge', 'sponge', 'A sponge!'), S_('bath', 'towel', 'towel', 'A towel!'),
];

/* Her giriş söylenecek cümle ya da parçadır; her parça ayrı bir ses kaydıdır. */
const SAY = {
  hello: "Hello! I'm Bear!",
  didIt: 'Yay! You did it!',
  hereSticker: 'Here is your sticker.',
  myStickers: 'My stickers!',
  bye: 'Bye-bye! Time to rest.',
  test: 'Hello! Clap your hands!',
  act: a => a.say,
  // Do it!
  lets: v => `Let's ${v.en}!`,
  cmd: v => v.cmd,
  chant: v => v.chant,
  is: v => `The bear is ${v.ing}.`,
  who: v => `Who is ${v.ing}?`,
  this: v => `This bear is ${v.ing}.`,
  again: 'Again!',
  yourTurn: 'Your turn!',
  // Things
  want: t => `I want the ${t.en}!`,
  name: t => Cap(t.en) + '!',
  that: t => `That's ${article(t.en)}.`,
  thanks: 'Thank you!',
  put: (t, p) => `Put the ${t} ${p.en} ${p.where}.`,
  short: p => p.short,
  // Feelings
  happy: 'Happy!',
  look: 'Look!',
  shh: 'Shh!',
};

/* Oyunun söyleyebileceği bütün parçalar: [{t, lang}] (tekrarsız). */
function allPhrases() {
  const out = new Map();
  const add = t => { if (t && !out.has('en|' + t)) out.set('en|' + t, { t, lang:'en' }); };
  [SAY.hello, SAY.didIt, SAY.hereSticker, SAY.myStickers, SAY.bye, SAY.test, SAY.again, SAY.yourTurn, SAY.thanks, SAY.happy, SAY.look, SAY.shh].forEach(add);
  PRAISE.forEach(add);
  ACTS.forEach(a => add(SAY.act(a)));
  VERBS.forEach(v => [SAY.lets(v), v.cmd, v.chant, SAY.is(v), SAY.who(v), SAY.this(v)].forEach(add));
  DAY.forEach(d => [d.ask, d.chant, d.done].forEach(add));
  THINGS.forEach(t => [SAY.want(t), SAY.name(t), SAY.that(t), Cap(article(t.en)) + '!', t.use].forEach(add));
  PUT_THINGS.forEach(t => PLACES.forEach(p => add(SAY.put(t, p))));
  PLACES.forEach(p => add(p.short));
  TALK.forEach(x => x.lines.forEach(add));
  FEELINGS.forEach(f => [f.is, f.fix, f.done].forEach(add));
  OPPOSITES.forEach(o => [o.a, o.b, o.intro, o.askA, o.askB].forEach(add));
  OPP_EXTRA.forEach(add);
  Object.values(CLOTHES).forEach(c => { add(c.name); add(c.put); });
  WEATHER.forEach(w => [w.is, w.feel, w.done].forEach(add));
  BATH.forEach(b => { add(b.ask); add(b.chant); });
  ['All clean!', 'A duck!'].forEach(add);
  STICKERS.forEach(s => add(s.say));
  return [...out.values()];
}

root.MINIK2 = { ACTS, VERBS, DAY, DAY_FIRST, DAY_LAST, THINGS, NO_GIVE, PLACES, PUT_THINGS, TALK, FEELINGS, HAPPY, OPPOSITES, CLOTHES, WEATHER, BATH,
  PRAISE, SHELVES, STICKERS, SAY, Cap, article, allPhrases };
})(typeof window !== 'undefined' ? window : globalThis);
