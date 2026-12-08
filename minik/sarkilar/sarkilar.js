/* Minik Şarkılar: şarkıların sözleri, ritmi, notaları, olayları ve oyunun söylediği diğer cümleler.
   Oyun (index.html) ve ses üretim betikleri (araclar/ses-uret.py, araclar/sarki-uret.py) bu dosyayı okur.
   Sesler tamamen yerelde üretilir: konuşma Kokoro-82M (Minik İngilizce ve Minik Çiftlik ile aynı kadın sesi),
   müzik numpy ile sentezlenir. Kokoro şarkı söylemez; sözler ritimli okunur, melodi bir zil sesidir.
   Hedef kitle 2–3 yaşta İngilizceyi yeni öğrenen çocuk: konuşma hızı .75 (ebeveynin isteğiyle .64'ten çıkarıldı; ritim aynı),
   kelimeler arasında boşluk, sayma 1,2 sn'de bir sayı, hızlanan tur yok. Hızlandırmadan önce bunu hatırla.
   Bilerek domuz ve türevi içerik yok; yeni şarkı ya da hayvan eklerken de eklenmemeli.
   Şarkılar geleneksel (kamu malı) ya da bu oyun için yazılmış özgün şarkılardır (On the Farm); hazır kayıt yok.

   Söz işareti (her satır `t`):
     kelimeler boşlukla ayrılır; kelime içinde  -  hece ayırır (okunurken silinir), ~ gerçek tire olur (Bye~bye);
     _  iki kelimeyi birlikte okunacak tek parça yapar (a_farm, lit-tle_star): melodili şarkıda araya nota boşluğu girmez,
        parça ilk hecesinin notasında başlar ve doğal akışında okunur; her kelime yine kendi hecesini/notasını sayar;
     ^  vurgulu heceden önce yazılır (varsayılan vurgu ilk hecede): a-^bove;
     {olay}  kelimenin başladığı anda olay tetikler ({a,b} birden çok olay); olayın sesi şarkının ev tablosundan gelir;
     @N  (yalnızca ritimli şarkılar) kelimenin N. vuruşa oturmasını sağlar; sonraki @'e kadarki kelimeler onunla gider.
     Kokoro'nun tanımadığı ya da harf harf okuduğu kelimelerin söylenişi SOYLE tablosunda ses birimleriyle verilir.
   Şarkı alanları:
     mode   'chant' (ritimli: bpm, hiz, intro, countSec, countHiz) ya da 'tune' (melodili: beat, hiz, pause);
     bpm    ritimli şarkıda tempo (vuruş/dk);  hiz  konuşmanın taban hızı (Kokoro .75; sığmazsa üretici en çok .80'e çıkarır);
     intro  sayarak başlama adedi, countSec her sayı arasındaki saniye, countHiz sayıların konuşma hızı;
     beat   melodili şarkıda bir vuruşun saniyesi;  pause  satırlar arası boşluk (sn).
   Satır alanları:
     b      ritimli şarkıda satırın vuruş sayısı;   bpm  bu satırdan itibaren tempo değişir;
     n, d   melodili şarkıda hece başına nota ve süre (vuruş);
     hits   'vuruş:ses[:olay]' listesi (ör. '4:clap:clap'): o vuruşta müzikte ses çalar, sahneye olay gider;
     quiet  satır daha kısık söylenir.
   Ses adları: nota (C5, G5 ...) ya da clap, stamp, boing, whoosh, thump, tick, pop, ding. */
(function (root) {
'use strict';

const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);

const SONGS = [
  { id:'hello', title:'Hello!', say:'Hello, hello!', scene:'hello', color:'#ff9f43', icon:'👋',
    mode:'chant', bpm:68, hiz:.75, intro:4, countSec:1.2, countHiz:.75,
    ev:{ wave:'G5', wave2:'E5', fine:'C6' },
    lines:[
      { t:'Hel-lo{wave}@0, hel-lo{wave}@1, hel-lo{wave}@2!', b:4 },
      { t:'Hel-lo{wave}@0, hel-lo{wave}@1, how@2 are you?', b:4 },
      { t:"I'm_fine{fine}@0, I'm_fine{fine}@1, thank@2 you!", b:4 },
      { t:'Wave{wave}@0, wave{wave}@1, wave{wave}@2 your hand@3.', b:5 },
      { t:'Hel-lo{wave}@0, hel-lo{wave}@1, hel-lo{wave}@2!', b:4 },
      { t:'Bye~bye{wave2}@0, bye~bye{wave2}@1, bye~bye{wave2}@2!', b:4 },
    ],
    tr:'Her "hello" ve "bye-bye"da el sallayın. "Fine" derken elinizi kalbinize koyun. Karşılıklı selamlaşın.' },

  { id:'body', title:'Head & Toes', say:'Head, shoulders, knees and toes!', scene:'body', color:'#ff6fae', icon:'🧒',
    mode:'chant', bpm:68, hiz:.75, intro:4, countSec:1.2, countHiz:.75,
    ev:{ head:'C6', shoulders:'A5', knees:'G5', toes:'E5', eyes:'E5', ears:'G5', mouth:'A5', nose:'C6' },
    lines:[
      { t:'Head{head}@0, shoul-ders{shoulders}@1, knees{knees}@2 and toes{toes}@3, knees{knees}@4 and toes{toes}@5.', b:8 },
      { t:'Head{head}@0, shoul-ders{shoulders}@1, knees{knees}@2 and toes{toes}@3, knees{knees}@4 and toes{toes}@5.', b:8 },
      { t:'Eyes{eyes}@0 and ears{ears}@1 and mouth{mouth}@2 and nose{nose}@3.', b:6 },
      { t:'Head{head}@0, shoul-ders{shoulders}@1, knees{knees}@2 and toes{toes}@3, knees{knees}@4 and toes{toes}@5.', b:8 },
      { t:'Head{head}@0, shoul-ders{shoulders}@1, knees{knees}@2 and toes{toes}@3, knees{knees}@4 and toes{toes}@5.', b:8 },
    ],
    tr:'Head: başınıza, shoulders: omuzlarınıza, knees: dizlerinize, toes: ayak parmaklarınıza dokunun. Eyes, ears, mouth, nose: yüzünüzde gösterin. Şarkı baştan sona aynı yavaş tempoda gider, hızlanmaz.' },

  { id:'hands', title:'Open, Shut', say:'Open, shut them!', scene:'hands', color:'#2f7cf6', icon:'🖐️',
    mode:'chant', bpm:68, hiz:.75, intro:4, countSec:1.2, countHiz:.75,
    ev:{ open:'C6', shut:'G5', clap:'clap', lap:'thump' },
    lines:[
      { t:'O-pen{open}@0, shut{shut}@1 them, o-pen{open}@2, shut{shut}@3 them, give@4 a_lit-tle, clap{clap}@6.', b:8 },
      { t:'O-pen{open}@0, shut{shut}@1 them, o-pen{open}@2, shut{shut}@3 them, put@4 them in your, lap{lap}@6.', b:8 },
      { t:'O-pen{open}@0, shut{shut}@1 them, o-pen{open}@2, shut{shut}@3 them, give@4 a_lit-tle, clap{clap}@6.', b:8 },
      { t:'O-pen{open}@0, shut{shut}@1 them, o-pen{open}@2, shut{shut}@3 them, put@4 them in your, lap{lap}@6.', b:8 },
    ],
    tr:'Open: ellerinizi açın, shut: yumruk yapın, clap: alkışlayın, lap: ellerinizi kucağınıza koyun. Şarkı baştan sona aynı yavaş tempoda gider, hızlanmaz.' },

  { id:'move', title:'Move!', say:'Move your body!', scene:'move', color:'#33b84a', icon:'💃',
    mode:'chant', bpm:72, hiz:.75, intro:4, countSec:1.2, countHiz:.75,
    ev:{},
    lines:[
      { t:'Clap{clap}@0, clap{clap}@1, clap{clap}@2 your hands@3.', b:8, hits:'4:clap:clap 5:clap:clap 6:clap:clap 7:clap:clap' },
      { t:'Stamp{stamp}@0, stamp{stamp}@1, stamp{stamp}@2 your feet@3.', b:8, hits:'4:stamp:stamp 5:stamp:stamp 6:stamp:stamp 7:stamp:stamp' },
      { t:'Jump{jump}@0, jump{jump}@1, jump{jump}@2 up high@3.', b:8, hits:'4:boing:jump 5:boing:jump 6:boing:jump 7:boing:jump' },
      { t:'Spin{spin}@0, spin{spin}@1, spin{spin}@2 a-round@3.', b:8, hits:'4:whoosh:spin 6:whoosh:spin' },
      { t:'Sit{sit}@0 down, sit{sit}@2 down, sit{sit}@4 down. Shh!@6', b:8, bpm:60, quiet:true },
    ],
    tr:'Sözler söylendikten sonraki dört vuruşta hareketi birlikte yapın: alkış, ayak vurma, zıplama, dönme. Sonunda oturun ve sakinleşin.' },

  { id:'twinkle', title:'Twinkle', say:'Twinkle, twinkle!', scene:'twinkle', color:'#8e44d8', icon:'⭐',
    mode:'tune', beat:.64, hiz:.75, pause:.7,
    lines:[
      { t:'Twin-kle, twin-kle, lit-tle_star,', n:'C5 C5 G5 G5 A5 A5 G5', d:'1 1 1 1 1 1 2' },
      { t:'How I won-der what you are!', n:'F5 F5 E5 E5 D5 D5 C5', d:'1 1 1 1 1 1 2' },
      { t:'Up a-^bove the_world so high,', n:'G5 G5 F5 F5 E5 E5 D5', d:'1 1 1 1 1 1 2' },
      { t:'Like a_dia-mond in the_sky.', n:'G5 G5 F5 F5 E5 E5 D5', d:'1 1 1 1 1 1 2' },
      { t:'Twin-kle, twin-kle, lit-tle_star,', n:'C5 C5 G5 G5 A5 A5 G5', d:'1 1 1 1 1 1 2' },
      { t:'How I won-der what you are!', n:'F5 F5 E5 E5 D5 D5 C5', d:'1 1 1 1 1 1 3' },
      { t:'Good night!', quiet:true },
    ],
    tr:'Parmaklarınızı yıldız gibi açıp kapatın. Son satırda ellerinizi yukarı kaldırın, "Good night" derken gözlerinizi kapatın.' },

  /* Özgün çiftlik şarkısı (sözleri ve ezgisi bu oyun için yazıldı; Old MacDonald'ın yerine). Kapı çalınır, ahırdan hayvan çıkar.
     Bilerek domuz yok. */
  { id:'farm', title:'On the Farm', say:'On the farm!', scene:'farm', color:'#ef3b36', icon:'🐄',
    mode:'tune', beat:.56, hiz:.75, pause:.6,
    ev:{ knock:'thump', open:'ding', snd:'C5', bye:'G5' },
    lines:[
      { t:'Here{farm} is the barn, the big red barn,', n:'C5 C5 E5 G5 G5 A5 G5 E5', d:'1 1 1 2 1 1 1 3' },
      ...[['cow', 'Moo', 'moo'], ['duck', 'Quack', 'quack'], ['sheep', 'Baa', 'baa'], ['hen', 'Cluck', 'cluck']].flatMap(([a, S1, s2]) => [
        { t:'Knock{knock}, knock{knock}! Who is there?', n:'G5 G5 E5 D5 C5', d:'1 1 1 1 3' },
        { t:`It{open} is a_${a}{animal:${a}}! ${S1}{snd}, ${s2}{snd}!`, n:'G4 C5 E5 G5 A5 G5', d:'1 1 1 2 1 2' },
        { t:`Hel-lo, ${a}, hel-lo!`, n:'F5 E5 D5 E5 C5', d:'1 1 2 1 3' },
      ]),
      { t:'Bye~bye{bye}, an-i-mals! Bye~bye, barn!', n:'G5 E5 F5 D5 E5 C5', d:'2 1 1 2 2 3' },
    ],
    tr:'Kapı çalınca birlikte "Knock, knock!" deyin, masaya vurun. Hayvan çıkınca sesini çıkarın ve el sallayıp "Hello, cow!" deyin. Şarkının sözleri ve ezgisi bu oyun için yazıldı.' },

  /* Geleneksel (1852, kamu malı). */
  { id:'row', title:'Row Your Boat', say:'Row, row, row your boat!', scene:'row', color:'#2f9de0', icon:'🚣',
    mode:'tune', beat:.32, hiz:.75, pause:.5,
    ev:{},
    lines:[
      ...[0, 1].flatMap(() => [
        { t:'Row{row}, row{row}, row{row} your boat,', n:'C5 C5 C5 D5 E5', d:'3 3 2 1 3' },
        { t:'Gent-ly{stream} down the stream.', n:'E5 D5 E5 F5 G5', d:'2 1 2 1 6' },
        { t:'Mer-ri-ly{merry}, mer-ri-ly, mer-ri-ly{merry}, mer-ri-ly,', n:'C6 C6 C6 G5 G5 G5 E5 E5 E5 C5 C5 C5', d:'1 1 1 1 1 1 1 1 1 1 1 1' },
        { t:'Life is but a dream{dream}.', n:'G5 F5 E5 D5 C5', d:'2 1 2 1 6' },
      ]),
      { t:'Splash{splash}!' },
    ],
    tr:'Yere oturun, çocuğun ellerini tutup ileri geri sallanarak kürek çekin. "Gently" derken yavaşlayın, "Merrily" derken gülümseyin, "Dream" derken başınızı yana yaslayın.' },

  /* Geleneksel (1910, kamu malı). */
  { id:'spider', title:'Itsy Bitsy Spider', say:'Itsy bitsy spider!', scene:'spider', color:'#8e5bd8', icon:'🕷️',
    mode:'tune', beat:.47, hiz:.75, pause:.5,
    ev:{ rain:'whoosh', sun:'ding' },
    lines:[
      ...[0, 1].flatMap(() => [
        { t:'The it-sy bit-sy spi-der climbed{up} up the wa-ter spout.', n:'G4 C5 C5 C5 D5 E5 E5 E5 D5 C5 D5 E5 C5', d:'1 1 1 1 1 2 1 1 1 1 1 1 3' },
        { t:'Down came the rain{rain} and washed the spi-der out{out}.', n:'E5 E5 F5 G5 G5 F5 E5 F5 G5 E5', d:'2 1 1 2 1 1 1 1 1 3' },
        { t:'Out came the sun{sun} and dried up all the rain.', n:'C5 C5 D5 E5 E5 D5 C5 D5 E5 C5', d:'2 1 1 2 1 1 1 1 1 3' },
        { t:'And the it-sy bit-sy spi-der climbed{up} up the spout a-gain.', n:'G4 G4 C5 C5 C5 D5 E5 E5 E5 D5 C5 D5 E5 C5', d:'1 1 1 1 1 1 2 1 1 1 1 1 1 3' },
      ]),
    ],
    tr:'İki elin işaret ve başparmaklarını birbirine değdirip örümcek gibi yukarı tırmandırın. "Rain" derken parmaklarla yağmur yağdırın, "Sun" derken kollarla büyük bir güneş yapın.' },

  /* Geleneksel (kamu malı); ezgi bu oyun için yazıldı, son kıta mutlu biter. */
  { id:'ducks', title:'Five Little Ducks', say:'Five little ducks!', scene:'ducks', color:'#ffb400', icon:'🦆',
    mode:'tune', beat:.46, hiz:.75, pause:.45,
    ev:{ quack:'pop', all:'ding' },
    lines:[
      ...[5, 4, 3, 2, 1].flatMap(c => {
        const W = ['no', 'one', 'two', 'three', 'four', 'five'], dk = k => k === 1 ? 'duck' : 'ducks';
        return [
          { t:`${Cap(W[c])} lit-tle ${dk(c)} went{go} out one day,`, n:'C5 C5 D5 E5 E5 D5 C5 D5', d:'1 1 1 1 1 1 1 3' },
          { t:'Moth-er duck said, quack{quack}, quack{quack}, quack{quack}, quack{quack}!', n:'G5 G5 E5 C5 G5 G5 G5 G5', d:'1 1 1 1 1 1 1 3' },
          { t:`And ${W[c - 1]} lit-tle ${dk(c - 1)} came{back} back.`, n:'E5 D5 C5 D5 E5 D5 C5', d:'1 1 1 1 1 1 3' },
        ];
      }),
      { t:'Moth-er duck went out{go2} one day,', n:'C5 C5 D5 E5 E5 D5 C5', d:'1 1 1 1 1 1 3' },
      { t:'Moth-er duck said, quack{quack}, quack{quack}, quack{quack}, quack{quack}!', n:'G5 G5 E5 C5 G5 G5 G5 G5', d:'1 1 1 1 1 1 1 3' },
      { t:'And all{all} the five lit-tle ducks came back!', n:'E5 E5 D5 C5 D5 E5 D5 D5 C5', d:'1 1 1 1 1 1 1 1 3' },
    ],
    tr:'Beş parmağınızı gösterin, her kıtada bir parmağı bükün: ördekler tepenin arkasına gider. "Quack, quack" derken eliyle ördek ağzı yapın. Sonunda beş parmağı birden açın: hepsi geri geldi!' },

  /* Geleneksel (kamu malı); "Little Bear" bu oyunun ayısı. */
  { id:'rain', title:'Rain, Rain', say:'Rain, rain, go away!', scene:'rain', color:'#3d97ec', icon:'🌧️',
    mode:'tune', beat:.5, hiz:.75, pause:.55,
    ev:{ rain:'tick', sun:'ding' },
    lines:[
      ...[0, 1].flatMap(() => [
        { t:'Rain{rain}, rain, go a-way{away},', n:'G5 E5 G5 G5 E5', d:'2 2 1 1 2' },
        { t:'Come a-gain an-oth-er day.', n:'G5 G5 E5 E5 G5 G5 E5', d:'1 1 1 1 1 1 2' },
        { t:'Lit-tle Bear wants to play{play}.', n:'G5 G5 E5 E5 G5 E5', d:'1 1 1 1 1 3' },
        { t:'Rain{rain}, rain, go a-way{away}!', n:'G5 E5 G5 G5 E5', d:'2 2 1 1 2' },
      ]),
      { t:'Hoo-ray{sun}! The sun is out!' },
    ],
    tr:'"Rain, rain" derken parmaklarla yağmur yağdırın, "go away" derken bulutları elinizle itin. "Play" derken zıplayın. Sonunda bulutlara dokununca güneş çıkar.' },
];

/* Söyleniş düzeltmeleri: kelimenin harfleri (küçük, yalnızca a-z0-9) → Kokoro ses birimleri (misaki, ABD İngilizcesi).
   Kokoro bunları sözlükte bulamayınca harf harf heceler: "Shh" → "es-eyç-eyç". Ses birimleri verilince doğru söyler.
   ee-eye: "Ee-i-ee-i-oh" nakaratı harfleri ayrı ayrı okunmasın diye ikişer hece bitişik (i-yay) söylenir. */
const SOYLE = { shh: 'ʃʃʃʃʃ', eeeye: 'ˈijˌI', grrr: 'ɡɹˈɚɹ' };

/* Hayvan sesleri (On the Farm'da hayvana dokununca, Five Little Ducks'ta ördeğe dokununca söylenir). */
const ANIMAL_SND = { cow:'Moo!', duck:'Quack quack!', sheep:'Baa, baa!', hen:'Cluck cluck!' };

/* Sayarak başlama: ritimli şarkılarda "One, two, three, four!" 1,2 sn'de bir sayı (sarki-uret.py üretir). */
const COUNT = ['One!', 'Two!', 'Three!', 'Four!'];

const SAY = {
  hello: "Hello! Let's sing!",
  didIt: 'Yay! You did it!',
  hereSticker: 'Here is your sticker.',
  myStickers: 'My stickers!',
  bye: 'Bye-bye! Time to rest.',
  title: s => s.say,
  sticker: s => s.say,
};

/* Satır işaretlerini silip okunacak/yazılacak düz metni verir (hece, vurgu, olay ve vuruş işaretleri gider). */
function plain(t) {
  return t.replace(/\{[^}]*\}/g, '').replace(/@\d+(?:\.\d+)?/g, '').replace(/\^/g, '').replace(/-/g, '').replace(/~/g, '-').replace(/_/g, ' ');
}

/* Oyunun kayıt dosyasından (ses/ses.mp3) söyleyeceği parçalar; şarkıların kendi sesleri sarki/ klasöründedir. */
function allPhrases() {
  const out = new Map();
  const add = t => { if (t && !out.has('en|' + t)) out.set('en|' + t, { t, lang:'en' }); };
  [SAY.hello, SAY.didIt, SAY.hereSticker, SAY.myStickers, SAY.bye].forEach(add);
  SONGS.forEach(s => add(SAY.title(s)));
  Object.values(ANIMAL_SND).forEach(add);
  return [...out.values()];
}

root.SARKI = { SONGS, SOYLE, ANIMAL_SND, COUNT, SAY, Cap, plain, allPhrases };
})(typeof window !== 'undefined' ? window : globalThis);
