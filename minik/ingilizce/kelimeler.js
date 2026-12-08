/* Minik İngilizce: kelimeler ve oyunun söylediği tüm cümleler.
   Oyun (index.html) ve ses üretim betiği (araclar/ses-uret.py) bu dosyayı okur.
   Bir cümleyi değiştirirsen sesleri yeniden üret; kaydı olmayan cümle cihazın sesiyle okunur. */
(function (root) {
'use strict';

const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five'];
const NUMTR = ['', 'bir', 'iki', 'üç', 'dört', 'beş'];
const E = (en, e, tr, snd, o = {}) => ({ kind:'emoji', en, e, tr, snd, ...o });
const COLOR = (en, hex, tr) => ({ kind:'color', en, hex, tr });
const SHAPE = (en, tr) => ({ kind:'shape', en, tr });
const NUM = n => ({ kind:'number', en:NUMW[n], n, tr:NUMTR[n] });

const CATS = [
  { id:'animals', en:'Animals', tr:'Hayvanlar', c:'#ff9f43', icon:'🐶', items:[
    E('dog','🐶','köpek','Woof woof!'), E('cat','🐱','kedi','Meow!'), E('cow','🐮','inek','Moo!'),
    E('duck','🦆','ördek','Quack quack!'), E('sheep','🐑','koyun','Baa, baa!'), E('chicken','🐔','tavuk','Cluck cluck!'),
    E('horse','🐴','at','Neigh!'), E('frog','🐸','kurbağa','Ribbit!'), E('lion','🦁','aslan','Roar!'),
    E('monkey','🐵','maymun','Hoo hoo, ha ha!'), E('bird','🐦','kuş','Tweet tweet!'), E('fish','🐟','balık','Blub blub!'),
    E('bear','🐻','ayı','Grrr!'), E('rabbit','🐰','tavşan','Hop hop!') ]},
  { id:'colors', en:'Colors', tr:'Renkler', c:'#ef3b36', icon:'balloons', items:[
    COLOR('red','#ef3b36','kırmızı'), COLOR('blue','#2f7cf6','mavi'), COLOR('yellow','#ffd22e','sarı'),
    COLOR('green','#33b84a','yeşil'), COLOR('orange','#ff8a1f','turuncu'), COLOR('purple','#8e44d8','mor'),
    COLOR('pink','#ff6fae','pembe'), COLOR('brown','#8b5a2b','kahverengi') ]},
  { id:'food', en:'Food', tr:'Yiyecekler', c:'#ff6b57', icon:'🍎', items:[
    E('apple','🍎','elma','Yum yum!'), E('banana','🍌','muz','Yum yum!'), E('strawberry','🍓','çilek','Yum yum!'),
    E('milk','🥛','süt','Yum yum!', { mass:true }), E('bread','🍞','ekmek','Yum yum!', { mass:true }), E('egg','🥚','yumurta','Yum yum!'),
    E('watermelon','🍉','karpuz','Yum yum!'), E('carrot','🥕','havuç','Crunch crunch!'), E('cake','🍰','pasta','Yum yum!'),
    E('cookie','🍪','kurabiye','Yum yum!'), E('pear','🍐','armut','Yum yum!'), E('ice cream','🍦','dondurma','Yum yum!') ]},
  { id:'numbers', en:'Numbers', tr:'Sayılar', c:'#2f7cf6', icon:'123', items:[ NUM(1), NUM(2), NUM(3), NUM(4), NUM(5) ]},
  { id:'shapes', en:'Shapes', tr:'Şekiller', c:'#8e44d8', icon:'shapes', items:[
    SHAPE('circle','daire'), SHAPE('square','kare'), SHAPE('triangle','üçgen'),
    SHAPE('star','yıldız'), SHAPE('heart','kalp'), SHAPE('diamond','karo') ]},
  { id:'vehicles', en:'Things that go', tr:'Taşıtlar', c:'#16a596', icon:'🚗', items:[
    E('car','🚗','araba','Beep beep!'), E('bus','🚌','otobüs','Honk honk!'), E('train','🚂','tren','Choo choo!'),
    E('airplane','✈️','uçak','Zoom!'), E('boat','⛵','tekne','Toot toot!'), E('bike','🚲','bisiklet','Ring ring!'),
    E('truck','🚚','kamyon','Vroom vroom!'), E('tractor','🚜','traktör','Putt putt!'), E('helicopter','🚁','helikopter','Whirr!'),
    E('rocket','🚀','roket','Whoosh!') ]},
  { id:'body', en:'My body', tr:'Vücudum', c:'#ff6fae', icon:'👀', items:[
    E('nose','👃','burun','Touch your nose!'), E('eyes','👀','gözler','Blink, blink!', { pl:true }), E('ear','👂','kulak','Touch your ear!'),
    E('mouth','👄','ağız','Open your mouth! Aah!'), E('hand','✋','el','Clap your hands!'), E('foot','🦶','ayak','Stamp your feet!'),
    E('tooth','🦷','diş','Show me your teeth!'), E('tongue','👅','dil','Stick out your tongue!') ]},
];
CATS.forEach(c => c.items.forEach(it => { it.cat = c.id; it.id = c.id + ':' + it.en; }));

/* Sayma nesneleri: her sayı × nesne için ayrı kayıt gerektiği için liste kısa tutuldu. */
const COUNTABLES = [
  { e:'🍎', s:'apple', p:'apples' }, { e:'🐤', s:'chick', p:'chicks' },
  { e:'🚗', s:'car', p:'cars' }, { e:'🌸', s:'flower', p:'flowers' } ];
const PRAISE = ['Yay!', 'Great job!', 'Well done!', 'You found it!', 'Super!', 'Hooray!', 'Good job!'];

const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const article = it => it.pl || it.mass ? it.en : (/^[aeiou]/.test(it.en) ? 'an ' : 'a ') + it.en;
const nounFor = (n, c) => n === 1 ? c.s : c.p;
const numNoun = (n, c) => `${Cap(NUMW[n])} ${nounFor(n, c)}!`;

/* Her fonksiyon söylenecek parçaların listesini verir; her parça ayrı bir ses kaydıdır. */
const SAY = {
  hello: "Hello! Let's play!",
  didIt: 'Yay! You did it!',
  hereSticker: 'Here is your sticker.',
  myStickers: 'My stickers!',
  bye: 'Bye-bye! Time to rest.',
  yes: 'Yes!',
  pop: 'Pop!',
  testDog: 'Where is the dog?',
  cat: c => `${c.en}!`,
  name: it => `${Cap(it.en)}!`,
  look(it, noun) {
    if (it.kind === 'color') return [`Look! ${Cap(it.en)}! ${Cap(article(it))} balloon.`];
    if (it.kind === 'number') return [`Look! ${Cap(it.en)}.`, numNoun(it.n, noun)];
    return [`Look! ${Cap(article(it))}!`];
  },
  tap: it => it.kind === 'emoji' && it.snd ? [SAY.name(it), it.snd] : [SAY.name(it)],
  where(it, noun) {
    if (it.kind === 'color') return `Pop the ${it.en} balloon!`;
    if (it.kind === 'number') return `Can you find ${it.en} ${nounFor(it.n, noun)}?`;
    return `Where ${it.pl ? 'are' : 'is'} the ${it.en}?`;
  },
  wrong(o, noun) {
    if (o.kind === 'color') return `That's ${o.en}.`;
    if (o.kind === 'number') return `That's ${o.en} ${nounFor(o.n, noun)}.`;
    return o.pl ? `Those are ${o.en}.` : `That's ${article(o)}.`;
  },
  right(it, noun, praise) {
    if (it.kind === 'color') return [SAY.pop, SAY.name(it), praise];
    if (it.kind === 'number') return [SAY.yes, numNoun(it.n, noun), praise];
    return [praise, SAY.name(it), it.snd];
  },
  count: noun => `How many ${noun.p}? Let's count!`,
  countDone: (n, noun) => numNoun(n, noun),
  sticker(it) {
    if (it.kind === 'color') return `${Cap(article(it))} balloon!`;
    if (it.kind === 'number') return `Number ${it.en}!`;
    return `${Cap(article(it))}!`;
  },
};

/* Oyunun söyleyebileceği bütün parçalar: [{t, lang}] (tekrarsız). */
function allPhrases() {
  const out = new Map();
  const add = (t, lang = 'en') => { if (t && !out.has(lang + '|' + t)) out.set(lang + '|' + t, { t, lang }); };
  [SAY.hello, SAY.didIt, SAY.hereSticker, SAY.myStickers, SAY.bye, SAY.yes, SAY.pop, SAY.testDog].forEach(t => add(t));
  PRAISE.forEach(t => add(t));
  CATS.forEach(c => {
    add(SAY.cat(c));
    c.items.forEach(it => {
      add(it.tr, 'tr');
      add(SAY.name(it));
      add(SAY.sticker(it));
      SAY.tap(it).forEach(t => add(t));
      if (it.kind === 'number') {
        COUNTABLES.forEach(noun => {
          SAY.look(it, noun).forEach(t => add(t));
          add(SAY.where(it, noun)); add(SAY.wrong(it, noun)); add(SAY.countDone(it.n, noun));
        });
      } else {
        SAY.look(it).forEach(t => add(t));
        add(SAY.where(it)); add(SAY.wrong(it));
      }
    });
  });
  COUNTABLES.forEach(noun => add(SAY.count(noun)));
  return [...out.values()];
}

root.MINIK = { NUMW, CATS, COUNTABLES, PRAISE, SAY, Cap, article, allPhrases };
})(typeof window !== 'undefined' ? window : globalThis);
