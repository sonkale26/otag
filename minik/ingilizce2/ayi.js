/* Minik İngilizce 2 çizimleri: eklemli ayı (Minik Şarkılar'daki ayının genişletilmiş hâli) ve sahne eşyaları.
   Ayı: viewBox 0 0 200 250. Kollar omuz (.ua) ve dirsek (.fa) gruplarıyla, bacaklar kalçadan (.leg) döner.
   Kök svg'ye verilen sınıflar ayıyı yönetir:
     p-<duruş>  jump clap run dance sing eat drink sleep kick throw wave sit + chest hug read phone umbrella tummy cry give stretch up shiver
     .go        duruşun tek seferlik hareketini (yeniden) oynatır (bkz. AYI.replay)
     f-<yüz>    happy sad sleep yawn o chew hurt
     h-<eşya>   cookie cup brush spoon phone ball umbrella book pillow blanket bandage   (elde ya da üstünde)
     w-<giysi>  sunhat sunglasses raincoat boots coat beanie scarf
   Renk geçişleri sayfadaki ortak <defs> içindedir (AYI.DEFS); gizli bir ekrandaki svg'ye bağlanınca Chrome boyamaz.
   CSS dönüşümleri öznitelikle yerleştirilmiş grupları ezer: hareket eden her şey iç gruptadır, transform-box: view-box. */
(function (root) {
'use strict';

const INK = '#2e3a6e', FUR = '#b8794a', CREAM = '#f6dcb8';
const f1 = v => +v.toFixed(1);
const ln = (d, w, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const K = (w = 2.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;

/* Elde tutulan eşyalar duruşun toplam kol açısıyla döner; çizim dünyadaki yönüyle yapılıp bu açı kadar geri çevrilir. */
const TOPLAM = { mouth:220, phone:-193, umbrella:-162, give:-80 };
const PAW_R = [153, 190], PAW_L = [47, 190];

const DEFS = `<radialGradient id="brFur" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#cf915e"/><stop offset="1" stop-color="#a86b3f"/></radialGradient>
<radialGradient id="aBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8e7e"/><stop offset="1" stop-color="#e2463a"/></radialGradient>
<radialGradient id="aBalloon" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9ec0"/><stop offset="1" stop-color="#e64b86"/></radialGradient>
<linearGradient id="aWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a86a"/><stop offset="1" stop-color="#b97a3f"/></linearGradient>
<linearGradient id="aCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b877"/><stop offset="1" stop-color="#c98d4c"/></linearGradient>
<linearGradient id="aWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad8ff"/><stop offset="1" stop-color="#4b9fe3"/></linearGradient>
<linearGradient id="aTub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f5"/></linearGradient>
<radialGradient id="aSun" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff4a6"/><stop offset="1" stop-color="#ffc52e"/></radialGradient>
<radialGradient id="aGlow"><stop offset="0" stop-color="#ffe680" stop-opacity=".95"/><stop offset=".55" stop-color="#ffd23c" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23c" stop-opacity="0"/></radialGradient>
<radialGradient id="aLight"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient>
<linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#cdeeff"/></linearGradient>
<mask id="aBite1" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/><circle cx="20" cy="-3" r="9.5" fill="#000"/><circle cx="21" cy="7" r="8.5" fill="#000"/><circle cx="17" cy="-11" r="7" fill="#000"/></mask><mask id="aBite1i" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/><circle cx="20" cy="-3" r="6.5" fill="#000"/><circle cx="21" cy="7" r="5.5" fill="#000"/><circle cx="17" cy="-11" r="4" fill="#000"/></mask><mask id="aBite2" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/><circle cx="20" cy="-3" r="9.5" fill="#000"/><circle cx="21" cy="7" r="8.5" fill="#000"/><circle cx="17" cy="-11" r="7" fill="#000"/><circle cx="-20" cy="5" r="9.5" fill="#000"/><circle cx="-21" cy="-5" r="8.5" fill="#000"/><circle cx="-16" cy="13" r="7" fill="#000"/></mask><mask id="aBite2i" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/><circle cx="20" cy="-3" r="6.5" fill="#000"/><circle cx="21" cy="7" r="5.5" fill="#000"/><circle cx="17" cy="-11" r="4" fill="#000"/><circle cx="-20" cy="5" r="6.5" fill="#000"/><circle cx="-21" cy="-5" r="5.5" fill="#000"/><circle cx="-16" cy="13" r="4" fill="#000"/></mask><clipPath id="aAppleClip" clipPathUnits="userSpaceOnUse"><path d="M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z"/></clipPath>`;

/* ---------- Eşyalar (her biri kendi merkezinde çizilir) ---------- */
const ART = {
  ball: () => `<circle r="20" fill="url(#aBall)" ${K()}/>${ln('M-18 -8Q0 2 18 -8', 4.5, '#fff')}${ln('M-17 9Q0 -1 17 9', 4.5, '#ffd23c')}<circle r="20" fill="none" ${K()}/><ellipse cx="-8" cy="-11" rx="5" ry="3.2" fill="#fff" opacity=".55"/>`,
  cup: () => `${ln('M13 -8Q24 -8 23 2Q22 11 11 9', 5.5)}${ln('M13 -8Q24 -8 23 2Q22 11 11 9', 2.4, '#4aa3e8')}<path d="M-15 -16H15L12 14Q11 19 6 19H-6Q-11 19 -12 14Z" fill="#4aa3e8" ${K()}/><ellipse cx="0" cy="-16" rx="15" ry="4" fill="#bfe6ff" ${K(2)}/><path d="M-6 -2l1.6 3.6 3.9.4-2.9 2.6.9 3.8-3.5-2-3.4 2 .8-3.8-2.9-2.6 3.9-.4z" fill="#ffd23c"/>`,
  spoon: () => `<g transform="rotate(-35)">${ln('M0 2V30', 8)}${ln('M0 2V30', 4, '#dfe6f1')}<ellipse cx="0" cy="-10" rx="9" ry="13" fill="#e9eef6" ${K()}/><ellipse cx="-2" cy="-13" rx="3" ry="5" fill="#fff"/></g>`,
  book: () => `<g transform="rotate(-8)"><rect x="-21" y="-16" width="42" height="32" rx="4" fill="#fff8ea" ${K()}/><rect x="-21" y="-16" width="38" height="32" rx="4" fill="#8e5bd8" ${K()}/>${ln('M-14 -16V16', 2.4, '#6c3fb5')}<path d="M3 -8l2.4 5 5.4.6-4 3.7 1.2 5.3L3 3.9-1.9 6.6-.8 1.3l-4-3.7 5.4-.6z" fill="#ffd23c" ${K(1.4)}/></g>`,
  shoe: () => `<path d="M-24 6C-24 -4 -18 -14 -10 -14C-6 -6 4 -4 10 -2C20 0 25 4 25 9V12H-24Z" fill="#ff9f43" ${K()}/><rect x="-25" y="10" width="51" height="6" rx="3" fill="#fff" ${K(2.2)}/>${ln('M-8 -9L-2 -3M-3 -11L3 -5', 2.2, '#fff')}<ellipse cx="-15" cy="-4" rx="3" ry="5" fill="#fff" opacity=".4"/>`,
  hat: () => `<ellipse cx="0" cy="6" rx="27" ry="8" fill="#f3d27e" ${K()}/><path d="M-15 6C-15 -12 15 -12 15 6Z" fill="#f6dc8c" ${K()}/><path d="M-15 1Q0 5 15 1V6Q0 10 -15 6Z" fill="#ff6b57"/>${ln('M-15 1Q0 5 15 1', 2)}`,
  sock: () => `<path d="M-8 -20H8V4Q8 6 10 7L18 11Q24 15 20 21Q17 25 11 22L-4 14Q-8 12 -8 7Z" fill="#fff" ${K()}/><path d="M-8 -20H8V-13H-8Z" fill="#33b84a"/><path d="M-8 -6H8V0H-8Z" fill="#33b84a"/><path d="M-8 -20H8V4Q8 6 10 7L18 11Q24 15 20 21Q17 25 11 22L-4 14Q-8 12 -8 7Z" fill="none" ${K()}/>`,
  phone: () => `<rect x="-13" y="-22" width="26" height="44" rx="6" fill="#3b4a7a" ${K()}/><rect x="-9" y="-16" width="18" height="28" rx="2.5" fill="#9ad8ff"/><circle cx="0" cy="17" r="2.6" fill="#9ad8ff"/><path d="M-5 -9h6M-5 -4h10M-5 1h8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
  cookie: () => `<circle r="13" fill="#d9a05b" ${K(2.4)}/><circle cx="-4" cy="-4" r="2.2" fill="#6e4520"/><circle cx="5" cy="-2" r="2" fill="#6e4520"/><circle cx="-1" cy="5" r="2.2" fill="#6e4520"/><circle cx="6" cy="6" r="1.5" fill="#6e4520"/>`,
  apple: () => `${ln('M0 -10Q1 -16 4 -19', 3, '#7a5a2a')}<path d="M3 -15C7 -22 15 -22 17 -17C12 -13 7 -12 3 -15Z" fill="#7fd65a" ${K(1.8)}/>
<path d="M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z" fill="#ef4b3f" ${K(2.4)}/><ellipse cx="-7" cy="-3" rx="3" ry="5" fill="#fff" opacity=".45"/>`,
  appleEat: () => {
    const BODY = 'M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z';
    const sap = `${ln('M0 -10Q1 -16 4 -19', 3, '#7a5a2a')}<path d="M3 -15C7 -22 15 -22 17 -17C12 -13 7 -12 3 -15Z" fill="#7fd65a" ${K(1.8)}/>`;
    const BITES = { aBite1:[[20, -3, 9.5], [21, 7, 8.5], [17, -11, 7]], aBite2:[[20, -3, 9.5], [21, 7, 8.5], [17, -11, 7], [-20, 5, 9.5], [-21, -5, 8.5], [-16, 13, 7]] };
    const isirik = (m) => `<g mask="url(#${m}i)"><path d="${BODY}" fill="#fff3d6" ${K(2.4)}/></g><g mask="url(#${m})"><path d="${BODY}" fill="#ef4b3f" ${K(2.4)}/><ellipse cx="-7" cy="-3" rx="3" ry="5" fill="#fff" opacity=".45"/></g>`
      + `<g clip-path="url(#aAppleClip)" mask="url(#${m}i)">${BITES[m].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="none" ${K(2.2)}/>`).join('')}</g>`;
    const kocan = `<path d="M-12 -11C-12 -16 12 -16 12 -11Q12 -6 6 -4Q3 3 6 9Q12 10 11 14C9 18 -9 18 -11 14Q-12 10 -6 9Q-3 3 -6 -4Q-12 -6 -12 -11Z" fill="#fff3d6" ${K(2.4)}/>
<path d="M-12 -11C-12 -16 12 -16 12 -11Q11 -7 7 -6H-7Q-11 -7 -12 -11Z" fill="#ef4b3f" ${K(2)}/><path d="M-10.5 13.5Q-9 10 -5 10H5Q9 10 10.5 13.5C9 17 -9 17 -10.5 13.5Z" fill="#ef4b3f" ${K(2)}/><ellipse cx="-2" cy="1" rx="1.4" ry="2.2" fill="#3b2a2e"/><ellipse cx="2.4" cy="4" rx="1.4" ry="2.2" fill="#3b2a2e"/>`;
    return `<g class="st0">${ART.apple()}</g><g class="st1">${sap}${isirik('aBite1')}</g><g class="st2">${sap}${isirik('aBite2')}</g><g class="st3">${ln('M0 -13Q1 -18 4 -21', 3, '#7a5a2a')}${kocan}</g>`;
  },
  glass: () => `<path d="M-13 -20H13L10 18Q9.5 21 6 21H-6Q-9.5 21 -10 18Z" fill="#eaf7ff" ${K(2.4)}/><path d="M-11.6 -6H11.6L10 18Q9.5 21 6 21H-6Q-9.5 21 -10 18Z" fill="#7cc8ff" opacity=".85"/><ellipse cx="0" cy="-6" rx="11.6" ry="2.4" fill="#b9e3ff"/><path d="M-8 -16L-6 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M-13 -20H13L10 18Q9.5 21 6 21H-6Q-9.5 21 -10 18Z" fill="none" ${K(2.4)}/>`,
  drum: () => `<path d="M-30 -10V22Q-30 32 0 32Q30 32 30 22V-10Z" fill="#ff6b57" ${K()}/>${ln('M-30 -8L-18 26L-6 -8L6 26L18 -8L30 22', 2.6, '#ffd23c')}<path d="M-30 22Q-30 32 0 32Q30 32 30 22" fill="none" stroke="#3d97ec" stroke-width="5"/>
<ellipse cx="0" cy="-10" rx="30" ry="9" fill="#fff6e0" ${K()}/><ellipse cx="0" cy="-10" rx="22" ry="5.5" fill="none" stroke="#f0dfb8" stroke-width="2"/><path d="M-30 -10Q0 0 30 -10" fill="none" stroke="#3d97ec" stroke-width="5"/><ellipse cx="0" cy="-10" rx="30" ry="9" fill="none" ${K()}/>
${ln('M-20 -30L-4 -14M20 -30L4 -14', 4.6)}${ln('M-20 -30L-4 -14M20 -30L4 -14', 2.4, '#e0a86a')}<circle cx="-21" cy="-31" r="4" fill="#ff6fae" ${K(1.8)}/><circle cx="21" cy="-31" r="4" fill="#ff6fae" ${K(1.8)}/>`,
  chair: () => `<rect x="-26" y="-64" width="8" height="64" rx="3" fill="url(#aWood)" ${K(2.4)}/><rect x="18" y="-64" width="8" height="64" rx="3" fill="url(#aWood)" ${K(2.4)}/><rect x="-24" y="-62" width="48" height="12" rx="4" fill="#ff9f43" ${K(2.4)}/><rect x="-24" y="-42" width="48" height="8" rx="3" fill="#ff9f43" ${K(2.2)}/>
<rect x="-30" y="-6" width="60" height="12" rx="4" fill="#ffb867" ${K()}/><rect x="-26" y="6" width="7" height="40" rx="3" fill="url(#aWood)" ${K(2.2)}/><rect x="19" y="6" width="7" height="40" rx="3" fill="url(#aWood)" ${K(2.2)}/>${ln('M-19 30H19', 4, '#c98d4c')}`,
  bag: () => `${ln('M-10 -26Q-10 -36 0 -36Q10 -36 10 -26', 5)}${ln('M-10 -26Q-10 -36 0 -36Q10 -36 10 -26', 2.4, '#ff9f43')}<path d="M-22 -18Q-22 -28 -12 -28H12Q22 -28 22 -18V22Q22 28 16 28H-16Q-22 28 -22 22Z" fill="#33b84a" ${K()}/>
<path d="M-22 -18Q-22 -28 -12 -28H12Q22 -28 22 -18V-6Q0 2 -22 -6Z" fill="#2a9a3c" ${K(2.4)}/><rect x="-12" y="6" width="24" height="16" rx="4" fill="#5ccf6a" ${K(2.2)}/><circle cx="0" cy="-4" r="3" fill="#ffd23c" ${K(1.6)}/>`,
  fruitbowl: () => `<g transform="translate(-14 -12)">${'<path d="M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z" fill="#ef4b3f" stroke="#2e3a6e" stroke-width="2.4"/>'}</g><g transform="translate(14 -12)">${'<path d="M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z" fill="#ef4b3f" stroke="#2e3a6e" stroke-width="2.4"/>'}</g><g transform="translate(0 -24)">${'<path d="M0 -9C6 -15 16 -13 16.5 -3C17 8 9 16 0 14C-9 16 -17 8 -16.5 -3C-16 -13 -6 -15 0 -9Z" fill="#7fd65a" stroke="#2e3a6e" stroke-width="2.4"/>'}${ln('M0 -10Q1 -15 4 -18', 2.6, '#7a5a2a')}</g>
<path d="M-34 -6Q-32 22 0 22Q32 22 34 -6Z" fill="#ffd23c" ${K()}/>${ln('M-24 6Q0 12 24 6', 2, '#e8b417')}`,
  sink: () => `<rect x="-14" y="18" width="28" height="74" rx="6" fill="#fff" ${K()}/>${ln('M-6 26V86', 2.4, '#dfe8f5')}
<path d="M32 -10V-36Q32 -42 26 -42H12Q6 -42 6 -36V-32" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M32 -10V-36Q32 -42 26 -42H12Q6 -42 6 -36V-32" fill="none" stroke="#dfe6f1" stroke-width="5" stroke-linecap="round"/>
<g class="stream"><rect x="2.5" y="-30" width="7" height="30" rx="3.5" fill="#7cc8ff"/></g>
<path d="M-62 -6H62Q62 22 30 24H-30Q-62 22 -62 -6Z" fill="#fff" ${K()}/><rect x="-66" y="-12" width="132" height="10" rx="5" fill="#e9f1fb" ${K(2.6)}/><ellipse cx="26" cy="-7" rx="16" ry="3" fill="#cfe2f5"/>`,
  comb: () => `<rect x="-20" y="-6" width="40" height="10" rx="4" fill="#ff6fae" ${K(2.2)}/>${ln('M-16 4V14M-10 4V14M-4 4V14M2 4V14M8 4V14M14 4V14', 2.6, '#ff6fae')}`,
  shoes: () => [-16, 16].map(x => `<g transform="translate(${x} 0) scale(.62)"><path d="M-24 6C-24 -4 -18 -14 -10 -14C-6 -6 4 -4 10 -2C20 0 25 4 25 9V12H-24Z" fill="#3d97ec" ${K(3.4)}/><rect x="-25" y="10" width="51" height="6" rx="3" fill="#fff" ${K(3)}/>${ln('M-8 -9L-2 -3M-3 -11L3 -5', 3, '#fff')}</g>`).join(''),
  socks: () => [-12, 12].map(x => `<g transform="translate(${x} 0) scale(.62)"><path d="M-8 -20H8V4Q8 6 10 7L18 11Q24 15 20 21Q17 25 11 22L-4 14Q-8 12 -8 7Z" fill="#fff" ${K(3.4)}/><path d="M-8 -20H8V-13H-8Z" fill="#33b84a"/><path d="M-8 -6H8V0H-8Z" fill="#33b84a"/><path d="M-8 -20H8V4Q8 6 10 7L18 11Q24 15 20 21Q17 25 11 22L-4 14Q-8 12 -8 7Z" fill="none" ${K(3.4)}/></g>`).join(''),
  car: () => `<path d="M-30 6V-4Q-30 -10 -24 -10H-14L-6 -22H14L22 -10H28Q34 -10 34 -4V6Q34 10 30 10H-26Q-30 10 -30 6Z" fill="#ff6b57" ${K()}/><path d="M-3 -19H12L18 -10H-3Z" fill="#cdeeff" ${K(2)}/><path d="M-7 -19L-12 -10H-6V-19Z" fill="#cdeeff" ${K(2)}/>${ln('M-26 -2H30', 2.4, '#ff9a8a')}
<circle cx="-16" cy="10" r="9" fill="#2e3a6e"/><circle cx="-16" cy="10" r="4" fill="#dfe6f1"/><circle cx="20" cy="10" r="9" fill="#2e3a6e"/><circle cx="20" cy="10" r="4" fill="#dfe6f1"/><rect x="30" y="-6" width="5" height="5" rx="1.5" fill="#ffd23c"/>`,
  crayon: () => `<g transform="rotate(-35)"><path d="M-5 -24L0 -36L5 -24Z" fill="#3d97ec" ${K(2)}/><rect x="-6" y="-24" width="12" height="52" rx="2.5" fill="#3d97ec" ${K(2.4)}/><rect x="-6" y="-14" width="12" height="30" fill="#fff8ea"/>${ln('M-6 -14H6M-6 16H6', 2.2)}${ln('M-3 -6Q0 -2 3 -6M-3 4Q0 8 3 4', 1.6, '#3d97ec')}<rect x="-6" y="-24" width="12" height="52" rx="2.5" fill="none" ${K(2.4)}/></g>`,
  drawing: () => `<rect x="-44" y="-34" width="88" height="68" rx="4" fill="#fffdf6" ${K()}/>
<g class="scrib"><circle cx="-22" cy="-14" r="9" fill="none" stroke="#ffb400" stroke-width="3.4" stroke-linecap="round" pathLength="1"/><path d="M-6 18V-2L10 -14L26 -2V18Z" fill="none" stroke="#ff6b57" stroke-width="3.4" stroke-linejoin="round" pathLength="1"/><path d="M-40 26Q-20 18 0 26T40 26" fill="none" stroke="#33b84a" stroke-width="3.4" stroke-linecap="round" pathLength="1"/></g>`,
  door: () => `<rect x="-38" y="-86" width="76" height="140" rx="4" fill="#2b2f4a"/><g transform="translate(-34 0)"><g class="dleaf"><rect x="0" y="-82" width="68" height="134" rx="3" fill="url(#aWood)" ${K()}/><rect x="10" y="-70" width="48" height="40" rx="4" fill="none" stroke="#a8703f" stroke-width="3"/><rect x="10" y="-20" width="48" height="56" rx="4" fill="none" stroke="#a8703f" stroke-width="3"/><circle cx="58" cy="-6" r="4.5" fill="#ffd23c" ${K(1.8)}/></g></g><rect x="-44" y="-92" width="88" height="10" rx="4" fill="#fff" ${K(2.4)}/>${ln('M-41 -82V54M41 -82V54', 6)}${ln('M-41 -82V54M41 -82V54', 3, '#fff')}`,
  toyBack: () => `<path d="M-44 -20H44L38 -28H-38Z" fill="#2a7fc9" ${K(2.4)}/><g class="tlid"><path d="M-46 -24L-40 -58H40L46 -24Z" fill="#7cc2ff" ${K()}/><path d="M0 -50l2.6 5.4 6 .7-4.4 4 1.2 5.8L0 -37l-5.4 3 1.2-5.8-4.4-4 6-.7z" fill="#ffd23c" ${K(1.4)}/></g>`,
  toyFront: () => `<path d="M-46 -20H46V28Q46 34 40 34H-40Q-46 34 -46 28Z" fill="#3d97ec" ${K()}/>${ln('M-46 -8H46', 3, '#2a7fc9')}<path d="M-14 12l3.6 7.4 8.2.9-6 5.6 1.6 8-7.4-4.1-7.2 4.1 1.6-8-6-5.6 8.2-.9z" transform="translate(14 -14) scale(.8)" fill="#ffd23c" ${K(1.4)}/><circle cx="-30" cy="10" r="5" fill="#ff6b57"/><circle cx="30" cy="10" r="5" fill="#33b84a"/>`,
  shelf: () => `<rect x="-70" y="-6" width="140" height="10" rx="4" fill="url(#aWood)" ${K(2.4)}/>${ln('M-56 4L-50 18M56 4L50 18', 4, '#a8703f')}`,
  frame: () => `<rect x="-32" y="-26" width="64" height="52" rx="4" fill="#ffd23c" ${K()}/><rect x="-24" y="-18" width="48" height="36" rx="2" fill="#bfe6ff"/><path d="M-24 18L-8 0L4 10L12 2L24 14V18Z" fill="#7fd65a"/><circle cx="12" cy="-8" r="5" fill="#ffe680"/><rect x="-24" y="-18" width="48" height="36" rx="2" fill="none" ${K(2)}/>`,
  plate: () => `<ellipse cx="0" cy="0" rx="34" ry="10" fill="#fff" ${K()}/><ellipse cx="0" cy="-1" rx="22" ry="5.5" fill="none" stroke="#dfe6f1" stroke-width="2"/>`,
  jar: () => `<rect x="-20" y="-30" width="40" height="8" rx="3" fill="#ff6b57" ${K()}/><path d="M-18 -22H18Q24 -22 24 -14V18Q24 26 16 26H-16Q-24 26 -24 18V-14Q-24 -22 -18 -22Z" fill="#e4f4ff" ${K()}/><g transform="translate(-9 12) scale(.62)">${'<circle r="13" fill="#d9a05b" stroke="#2e3a6e" stroke-width="2.4"/><circle cx="-4" cy="-4" r="2.2" fill="#6e4520"/><circle cx="5" cy="1" r="2" fill="#6e4520"/>'}</g><g transform="translate(9 14) scale(.62)">${'<circle r="13" fill="#d9a05b" stroke="#2e3a6e" stroke-width="2.4"/><circle cx="-3" cy="-4" r="2.2" fill="#6e4520"/><circle cx="4" cy="3" r="2" fill="#6e4520"/>'}</g><g transform="translate(0 -1) scale(.62)">${'<circle r="13" fill="#d9a05b" stroke="#2e3a6e" stroke-width="2.4"/><circle cx="-4" cy="2" r="2.2" fill="#6e4520"/><circle cx="4" cy="-4" r="2" fill="#6e4520"/>'}</g><path d="M-17 -16V12" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  block: c => `<rect x="-14" y="-14" width="28" height="28" rx="4" fill="${c || '#ffc93c'}" ${K(2.4)}/><rect x="-8" y="-8" width="16" height="16" rx="2" fill="#fff" opacity=".45"/>`,
  tower: () => ['#ff6b57', '#ffc93c', '#33b84a', '#3d97ec'].map((c, i) => `<g transform="translate(${i % 2 ? 3 : -3} ${42 - i * 28})">${ART.block(c)}</g>`).join(''),
  bowl: () => `${ln('M8 -16L26 -30', 7)}${ln('M8 -16L26 -30', 3.5, '#dfe6f1')}<ellipse cx="28" cy="-32" rx="6" ry="4" transform="rotate(-38 28 -32)" fill="#e9eef6" ${K(2)}/><ellipse cx="0" cy="-12" rx="28" ry="8" fill="#ffe7a8" ${K(2.2)}/><g fill="#f0a640"><circle cx="-12" cy="-13" r="3"/><circle cx="-2" cy="-15" r="3"/><circle cx="9" cy="-12" r="3"/><circle cx="2" cy="-10" r="2.6"/></g><path d="M-28 -12Q-26 14 0 14Q26 14 28 -12Q14 -6 0 -6Q-14 -6 -28 -12Z" fill="#ff8a6b" ${K()}/>${ln('M-20 0Q0 6 20 0', 2, '#ffb6a0')}`,
  soap: () => `<rect x="-20" y="-12" width="40" height="24" rx="10" fill="#ff9ec0" ${K()}/><ellipse cx="-6" cy="-5" rx="9" ry="3" fill="#fff" opacity=".55"/><g fill="#fff" ${K(1.6)}><circle cx="16" cy="-18" r="6"/><circle cx="6" cy="-24" r="4"/><circle cx="20" cy="-30" r="3"/></g>`,
  toothbrush: () => `<g transform="rotate(-30)"><rect x="-4.5" y="-6" width="9" height="40" rx="4.5" fill="#3d97ec" ${K(2.2)}/><rect x="-6" y="-24" width="12" height="20" rx="3" fill="#fff" ${K(2.2)}/>${ln('M-6 -19H6M-6 -14H6M-6 -9H6', 1.4, '#c9d6ee')}<path d="M-5 -28Q0 -34 5 -28Q3 -24 -3 -24Z" fill="#7fe0c4" ${K(1.6)}/></g>`,
  pillow: () => `<path d="M-30 -16Q0 -24 30 -16Q36 0 30 16Q0 24 -30 16Q-36 0 -30 -16Z" fill="#e8f1ff" ${K()}/>${ln('M-22 -8Q0 -13 22 -8', 2, '#c9d9f5')}<circle cx="-14" cy="4" r="2.2" fill="#b9cdf2"/><circle cx="0" cy="6" r="2.2" fill="#b9cdf2"/><circle cx="14" cy="4" r="2.2" fill="#b9cdf2"/>`,
  blanket: () => `<path d="M-36 -22H36Q42 -22 42 -16V18Q42 24 36 24H-36Q-42 24 -42 18V-16Q-42 -22 -36 -22Z" fill="#7cc2ff" ${K()}/><path d="M-42 -10H42M-42 10H42" stroke="#5aa8ec" stroke-width="4"/>${[[-24, -1], [0, 1], [24, -1]].map(([x, y]) => `<path d="M${x} ${y - 6}l1.8 4 4.4.5-3.3 3 1 4.3-3.9-2.2-3.9 2.2 1-4.3-3.3-3 4.4-.5z" fill="#ffd23c"/>`).join('')}`,
  bandage: () => `<g transform="rotate(-25)"><rect x="-24" y="-8" width="48" height="16" rx="8" fill="#f6d0a8" ${K(2.2)}/><rect x="-8" y="-8" width="16" height="16" fill="#efbf91"/><rect x="-24" y="-8" width="48" height="16" rx="8" fill="none" ${K(2.2)}/><g fill="#d59a6a"><circle cx="-16" cy="-2" r="1.2"/><circle cx="-16" cy="3" r="1.2"/><circle cx="16" cy="-2" r="1.2"/><circle cx="16" cy="3" r="1.2"/></g></g>`,
  bed: () => `<rect x="-62" y="-50" width="12" height="78" rx="5" fill="url(#aWood)" ${K()}/><rect x="50" y="-26" width="12" height="54" rx="5" fill="url(#aWood)" ${K()}/><rect x="-54" y="-8" width="108" height="22" rx="8" fill="#fff" ${K()}/><path d="M-30 -10H54V14H-30Z" fill="#7cc2ff" ${K()}/><rect x="-58" y="14" width="116" height="10" rx="4" fill="url(#aWood)" ${K()}/><path d="M-50 -16Q-40 -24 -32 -16Q-30 -8 -34 -6H-48Q-52 -8 -50 -16Z" fill="#e8f1ff" ${K(2.2)}/>`,
  sun: () => `${Array.from({ length:12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), d = `M${f1(c * 33)} ${f1(s * 33)}L${f1(c * 44)} ${f1(s * 44)}`; return ln(d, 8.5) + ln(d, 4.5, '#ffc52e'); }).join('')}
<circle r="27" fill="url(#aSun)" ${K()}/><ellipse cx="-9.5" cy="-4" rx="3.2" ry="4" fill="${INK}"/><ellipse cx="9.5" cy="-4" rx="3.2" ry="4" fill="${INK}"/><circle cx="-10.6" cy="-5.6" r="1.2" fill="#fff"/><circle cx="8.4" cy="-5.6" r="1.2" fill="#fff"/>
<ellipse cx="-16" cy="6" rx="4.2" ry="2.6" fill="#ff8a6b" opacity=".5"/><ellipse cx="16" cy="6" rx="4.2" ry="2.6" fill="#ff8a6b" opacity=".5"/>${ln('M-7 9Q0 15 7 9', 2.3)}`,
  cloud: (c = '#fff') => `<path d="M-44 20C-58 20 -58 0 -44 -1C-46 -18 -26 -26 -16 -14C-10 -32 18 -32 22 -12C34 -18 50 -6 44 8C56 10 54 20 42 20Z" fill="${c}" ${K()}/>`,
  rainy: () => `${[[-24, 30], [-4, 34], [16, 30], [32, 36]].map(([x, y]) => `<path d="M${x} ${y}c3 5 4 8 4 10a4 4 0 0 1-8 0c0-2 1-5 4-10z" fill="#59b3ff" stroke="#2f78c8" stroke-width="1.4"/>`).join('')}${ART.cloud('#e4ebf7')}`,
  sunny: () => ART.sun(),
  snowy: () => `<circle cx="0" cy="16" r="22" fill="#fff" ${K()}/><circle cx="0" cy="-16" r="15" fill="#fff" ${K()}/><path d="M-14 -27H14L10 -31H-10Z" fill="#3d97ec" ${K(2)}/><rect x="-9" y="-44" width="18" height="15" rx="3" fill="#3d97ec" ${K(2)}/><circle cx="-5" cy="-18" r="2" fill="${INK}"/><circle cx="5" cy="-18" r="2" fill="${INK}"/><path d="M0 -14L10 -12L0 -10Z" fill="#ff8a3d" ${K(1.4)}/>${ln('M-12 -4Q0 2 12 -4', 5, '#ff6b57')}<circle cx="0" cy="12" r="2.2" fill="${INK}"/><circle cx="0" cy="22" r="2.2" fill="${INK}"/>`,
  flake: () => `<g stroke="#9ad0ff" stroke-width="2.6" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -9V9" transform="rotate(${a})"/>`).join('')}</g>`,
  balloon: () => `${ln('M0 34Q-6 48 2 62Q8 74 0 84', 2, '#8a94b8')}<path d="M0 -36C22 -36 32 -16 30 2C28 20 14 32 0 34C-14 32 -28 20 -30 2C-32 -16 -22 -36 0 -36Z" fill="url(#aBalloon)" ${K()}/><path d="M-5 34L5 34L3 40L-3 40Z" fill="#e64b86" ${K(2)}/><ellipse cx="-12" cy="-16" rx="6" ry="10" fill="#fff" opacity=".45" transform="rotate(20 -12 -16)"/>`,
  lamp: () => `<g class="lightglow"><circle cx="0" cy="-28" r="64" fill="url(#aLight)"/></g><rect x="-4" y="-14" width="8" height="40" fill="#c9a24a" ${K(2.2)}/><path d="M-24 30Q0 20 24 30V36H-24Z" fill="#c9a24a" ${K(2.2)}/><path d="M-30 -14L-18 -48H18L30 -14Z" fill="#ffe7a3" ${K()}/><g class="shade-on"><path d="M-30 -14L-18 -48H18L30 -14Z" fill="#fff3a0"/><path d="M-30 -14L-18 -48H18L30 -14Z" fill="none" ${K()}/></g>${ln('M-12 -40L-18 -20', 2.4, '#fff')}`,
  soup: () => `<g class="steam">${ln('M-10 -22Q-16 -32 -10 -40Q-4 -48 -10 -56', 3.5, '#c9d6ee')}${ln('M4 -24Q-2 -34 4 -42Q10 -50 4 -58', 3.5, '#c9d6ee')}${ln('M16 -20Q10 -28 16 -36', 3.5, '#c9d6ee')}</g><ellipse cx="0" cy="-10" rx="28" ry="8" fill="#ffb24d" ${K(2.2)}/><path d="M-28 -10Q-26 16 0 16Q26 16 28 -10Q14 -4 0 -4Q-14 -4 -28 -10Z" fill="#ff6b57" ${K()}/><ellipse cx="-8" cy="-11" rx="4" ry="2" fill="#fff" opacity=".6"/>`,
  icecream: () => `<path d="M-14 0L0 40L14 0Z" fill="#e9b877" ${K()}/>${ln('M-8 8L6 22M-2 4L10 16M6 4L-6 20', 1.6, '#c98d4c')}<circle cx="-7" cy="-6" r="11" fill="#ffd6e7" ${K(2.4)}/><circle cx="8" cy="-8" r="11" fill="#fff4c8" ${K(2.4)}/><circle cx="0" cy="-20" r="11" fill="#c9f0dc" ${K(2.4)}/><circle cx="0" cy="-33" r="4" fill="#ff5d7a" ${K(1.8)}/>`,
  giftbox: () => `<path d="M-30 -6H30V30Q30 34 26 34H-26Q-30 34 -30 30Z" fill="#7cc2ff" ${K()}/><rect x="-5" y="-6" width="10" height="40" fill="#ffd23c"/><path d="M-30 -6H30V30Q30 34 26 34H-26Q-30 34 -30 30Z" fill="none" ${K()}/><g class="lid"><rect x="-34" y="-18" width="68" height="14" rx="4" fill="#5aa8ec" ${K()}/><rect x="-5" y="-18" width="10" height="14" fill="#ffd23c"/><path d="M0 -18C-12 -30 -20 -22 -10 -18M0 -18C12 -30 20 -22 10 -18" fill="none" ${K(2.4)}/></g>`,
  tub: () => `<path d="M-92 -6H92V22Q92 46 66 46H-66Q-92 46 -92 22Z" fill="url(#aTub)" ${K(3)}/><rect x="-98" y="-14" width="196" height="12" rx="6" fill="#fff" ${K(3)}/><path d="M-70 46L-76 60H-62L-60 46ZM70 46L76 60H62L60 46Z" fill="#c9a24a" ${K(2.4)}/>${ln('M-78 4Q-80 24 -60 36', 3, '#fff')}`,
  duck: () => `<path d="M-17 -1C-22 -6 -21 -10 -14 -8" fill="#ffc425" ${K(2.2)}/><ellipse cx="-3" cy="5" rx="17" ry="11" fill="#ffd23c" ${K(2.4)}/><circle cx="10" cy="-8" r="10" fill="#ffd23c" ${K(2.4)}/><path d="M18 -9Q27 -9 27 -5Q22 -2 17 -4Z" fill="#ff9a2e" ${K(2)}/><ellipse cx="12" cy="-10" rx="2.2" ry="2.8" fill="${INK}"/><circle cx="11.4" cy="-11" r=".8" fill="#fff"/><ellipse cx="7" cy="-4" rx="2.6" ry="1.6" fill="#ff8a6b" opacity=".55"/>${ln('M-9 3Q-3 10 4 4', 2)}`,
  sponge: () => `<rect x="-20" y="-13" width="40" height="26" rx="7" fill="#ffd23c" ${K()}/><g fill="#e8b417"><circle cx="-10" cy="-4" r="2.6"/><circle cx="2" cy="3" r="3"/><circle cx="11" cy="-5" r="2.2"/><circle cx="-4" cy="7" r="1.8"/></g>`,
  towel: () => `<rect x="-26" y="-20" width="52" height="40" rx="6" fill="#ffb5a5" ${K()}/><path d="M-26 -8H26M-26 -2H26" stroke="#fff" stroke-width="3"/><path d="M-26 10H26" stroke="#ff8a7a" stroke-width="3"/><rect x="-26" y="-20" width="52" height="40" rx="6" fill="none" ${K()}/>`,
  bubbles: () => [[0, 0, 14], [-18, 8, 9], [16, 10, 8], [-6, -18, 7], [14, -12, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8f6ff" stroke="#8fc8f0" stroke-width="2"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .25}" fill="#fff"/>`).join(''),
  bottle: () => `<rect x="-6" y="-34" width="12" height="10" rx="2" fill="#ff6fae" ${K(2.2)}/><path d="M-14 -24H14Q18 -24 18 -20V24Q18 30 12 30H-12Q-18 30 -18 24V-20Q-18 -24 -14 -24Z" fill="#c8ecff" ${K()}/><g fill="#fff" stroke="#8fc8f0" stroke-width="1.6"><circle cx="-4" cy="8" r="6"/><circle cx="6" cy="-4" r="4"/></g>`,
  faucet: () => `<rect x="-6" y="-30" width="12" height="20" fill="#c9d6ee" ${K(2.2)}/><path d="M-6 -14H22Q30 -14 30 -6V0H20V-4H-6Z" fill="#dfe6f1" ${K(2.2)}/><rect x="-14" y="-36" width="28" height="8" rx="4" fill="#ff6b57" ${K(2.2)}/>`,
  // Giysiler (askıdaki hâlleri)
  sunhat: () => ART.hat(),
  sunglasses: () => `<path d="M-26 -6H-4Q-2 8 -14 10Q-26 10 -26 -6Z" fill="#2e3a6e" ${K(2)}/><path d="M4 -6H26Q26 10 14 10Q2 8 4 -6Z" fill="#2e3a6e" ${K(2)}/>${ln('M-4 -4Q0 -7 4 -4', 2.6)}${ln('M-26 -5L-32 -9M26 -5L32 -9', 2.6)}<path d="M-20 -3l6 0" stroke="#9ad8ff" stroke-width="2" stroke-linecap="round"/><path d="M10 -3l6 0" stroke="#9ad8ff" stroke-width="2" stroke-linecap="round"/>`,
  raincoat: (c = '#ffd23c', d = '#e8b417') => `<path d="M-14 -26Q0 -32 14 -26L30 -16L36 6L24 8L22 -4V28H-22V-4L-24 8L-36 6L-30 -16Z" fill="${c}" ${K()}/>${ln('M0 -24V28', 2.4, d)}<g fill="${d}"><circle cx="-5" cy="-10" r="2.4"/><circle cx="-5" cy="4" r="2.4"/><circle cx="-5" cy="18" r="2.4"/></g><path d="M-14 -26Q0 -18 14 -26" fill="none" ${K(2.2)}/>`,
  coat: () => ART.raincoat('#5aa8ec', '#3d82cf'),
  boots: () => [[-13, '#ff6b57'], [13, '#ff6b57']].map(([x, c]) => `<path d="M${x - 8} -22H${x + 8}V8Q${x + 8} 10 ${x + 12} 11Q${x + 18} 13 ${x + 18} 18V22H${x - 8}Z" fill="${c}" ${K(2.4)}/>${ln(`M${x - 8} -14H${x + 8}`, 2.2, '#d94c3c')}`).join(''),
  umbrella: () => `${ln('M0 -16V30Q0 38 -8 36', 4.5)}${ln('M0 -16V30Q0 38 -8 36', 2, '#c9a24a')}<path d="M-38 -10Q-36 -42 0 -42Q36 -42 38 -10Q30 -16 22 -10Q16 -18 8 -10Q0 -18 -8 -10Q-16 -18 -22 -10Q-30 -16 -38 -10Z" fill="#ff6b57" ${K()}/>${ln('M0 -42Q-8 -30 -8 -10M0 -42Q8 -30 8 -10', 2, '#d94c3c')}<circle cx="0" cy="-44" r="3" fill="#ffd23c" ${K(1.6)}/>`,
  beanie: () => `<path d="M-24 6C-24 -22 24 -22 24 6Z" fill="#2f4a8a" ${K()}/><rect x="-26" y="2" width="52" height="12" rx="5" fill="#4f6db0" ${K(2.4)}/>${ln('M-14 -10V2M0 -16V2M14 -10V2', 2, '#1d3168')}<circle cx="0" cy="-20" r="7" fill="#fff" ${K(2.2)}/>`,
  scarf: () => `<path d="M-26 -10Q0 0 26 -10V2Q0 12 -26 2Z" fill="#33b84a" ${K(2.4)}/><path d="M8 0L14 26H2L-2 2Z" fill="#33b84a" ${K(2.4)}/>${ln('M4 20H13M2 24H14', 2, '#fff')}${ln('M-16 -6V3M-4 -3V6M10 -4V4', 2, '#2a9a3c')}`,
  window: () => `<rect x="-46" y="-40" width="92" height="80" rx="6" fill="url(#aSky)" ${K(3)}/><g class="wsun" transform="translate(16 -6) scale(.5)">${'' /* güneş içeride çizilir */}</g>${ln('M0 -40V40M-46 0H46', 4, '#fff')}<rect x="-46" y="-40" width="92" height="80" rx="6" fill="none" ${K(3)}/>`,
  heart: () => `<path d="M0 12C-14 2 -18 -8 -12 -14C-7 -19 -1 -16 0 -11C1 -16 7 -19 12 -14C18 -8 14 2 0 12Z" fill="#ff5d7a" ${K(2.2)}/>`,
  table: () => `<rect x="-70" y="-8" width="140" height="14" rx="5" fill="url(#aWood)" ${K()}/><rect x="-62" y="6" width="10" height="62" rx="3" fill="url(#aWood)" ${K(2.4)}/><rect x="52" y="6" width="10" height="62" rx="3" fill="url(#aWood)" ${K(2.4)}/>${ln('M-60 -3H60', 2, '#f0c08a')}`,
  boxBack: () => `<path d="M-40 -16L-52 -34L-32 -26ZM40 -16L52 -34L32 -26Z" fill="url(#aCard)" ${K(2.4)}/><path d="M-40 -16H40L34 -24H-34Z" fill="#8a5a33" ${K(2.4)}/>`,
  boxFront: () => `<path d="M-40 -16H40V30Q40 34 36 34H-36Q-40 34 -40 30Z" fill="url(#aCard)" ${K()}/>${ln('M-24 -2H24', 2.4, '#b27a3e')}`,
};
ART.box = () => ART.boxBack() + ART.boxFront();
/* Çıkartma ve simge kutuları (viewBox). */
const VB = {
  glass:'-17 -24 34 48', drum:'-36 -38 72 74', chair:'-34 -68 68 118', bag:'-26 -40 52 72', car:'-34 -26 72 40', crayon:'-22 -26 44 52', drawing:'-48 -38 96 76', door:'-48 -96 96 154', apple:'-20 -22 40 40', fruitbowl:'-38 -38 76 64', sink:'-70 -56 140 152', comb:'-24 -10 48 28', shoes:'-34 -14 68 30', socks:'-26 -16 52 36', ball:'-26 -26 52 52', cup:'-22 -26 50 50', spoon:'-24 -26 48 54', book:'-26 -24 52 48', shoe:'-30 -20 60 40', hat:'-30 -16 60 30', sock:'-14 -24 40 50', phone:'-18 -26 36 52',
  cookie:'-16 -16 32 32', jar:'-28 -34 56 64', tower:'-20 -46 40 106', bowl:'-32 -38 66 56', soap:'-24 -34 48 50', toothbrush:'-22 -30 44 60', bed:'-66 -54 132 82',
  sun:'-48 -48 96 96', sunny:'-48 -48 96 96', rainy:'-60 -32 120 82', snowy:'-28 -48 56 92', balloon:'-34 -40 68 128', lamp:'-34 -54 68 94', soup:'-32 -60 64 80',
  icecream:'-20 -40 40 84', giftbox:'-38 -34 76 72', duck:'-24 -22 54 40', sponge:'-24 -16 48 32', towel:'-30 -24 60 48', bubbles:'-30 -28 60 50',
  pillow:'-38 -26 76 52', blanket:'-46 -26 92 54', bandage:'-28 -22 56 44', sunhat:'-30 -16 60 30', sunglasses:'-34 -12 68 26', raincoat:'-40 -34 80 66',
  coat:'-40 -34 80 66', boots:'-24 -26 58 52', umbrella:'-42 -50 84 92', beanie:'-30 -30 60 48', scarf:'-30 -16 60 46', bottle:'-22 -38 44 72', heart:'-20 -20 40 36',
};
const icon = (name, cls = 'mini') => `<svg class="${cls}" viewBox="${VB[name] || '-40 -40 80 80'}" aria-hidden="true">${ART[name]()}</svg>`;

/* ---------- Ayı ---------- */
function bearSVG() {
  const M = (sg, x) => +(100 + sg * (x - 100)).toFixed(1);
  const held = (cls, art, rot) => `<g class="pr ${cls}" transform="translate(${PAW_R[0]} ${PAW_R[1]}) rotate(${rot})">${art}</g>`;
  const arm = sg => {
    const k = sg > 0 ? 'L' : 'R', sh = [M(sg, 64), 128], el = [M(sg, 56), 160], pw = [M(sg, 47), 190];
    const ua = `M${sh[0]} ${sh[1]}L${el[0]} ${el[1]}`, fa = `M${el[0]} ${el[1]}L${pw[0]} ${pw[1] - 4}`;
    const props = k === 'R' ? [
      held('h-apple', `<g transform="translate(-18 -14)"><g class="food">${ART.appleEat()}</g></g>`, -TOPLAM.mouth),
      held('h-glass', `<g transform="translate(-15 -6) rotate(-26) scale(.95)">${ART.glass()}</g>`, -TOPLAM.mouth),
      held('h-balloon', `${ln('M0 -4Q-6 -30 2 -56', 2, '#8a94b8')}<g transform="translate(4 -92) scale(.9)">${ART.balloon().replace(/<path d="M0 34Q[^"]*"[^>]*>/, '')}</g>`, -TOPLAM.give),
      held('h-cookie', `<g transform="translate(-17 -13)"><g class="food">${ART.cookie()}</g></g>`, -TOPLAM.mouth),
      held('h-cup', `<g transform="translate(-16 -4) rotate(-28) scale(.8)">${ART.cup()}</g>`, -TOPLAM.mouth),
      held('h-brush', `<g class="brm"><rect x="-6" y="-4.5" width="34" height="9" rx="4.5" fill="#3d97ec" ${K(2.2)}/><rect x="-26" y="-7" width="20" height="12" rx="3" fill="#fff" ${K(2.2)}/>${ln('M-22 -7V5M-17 -7V5M-12 -7V5', 1.4, '#c9d6ee')}<path d="M-25 -7Q-16 -14 -7 -7Z" fill="#7fe0c4" ${K(1.6)}/></g>`, -TOPLAM.mouth),
      held('h-spoon', `<g transform="translate(-14 -10) rotate(-10)">${ART.spoon()}</g>`, -TOPLAM.mouth),
      held('h-comb', `<g transform="translate(-14 -18) rotate(-80)"><g class="cmb">${ART.comb()}</g></g>`, -TOPLAM.phone),
      held('h-phone', `<g transform="translate(-6 -10) rotate(-12) scale(.8)">${ART.phone()}</g>`, -TOPLAM.phone),
      held('h-umbrella', `<g transform="translate(0 -46) scale(1.5)">${ART.umbrella()}</g>`, -TOPLAM.umbrella),
      `<g class="pr h-ball"><g class="pball" style="transform-origin:${PAW_R[0]}px ${PAW_R[1]}px"><circle cx="${PAW_R[0]}" cy="${PAW_R[1] + 17}" r="14" fill="url(#aBall)" ${K(2.4)}/>${ln(`M${PAW_R[0] - 12} ${PAW_R[1] + 12}Q${PAW_R[0]} ${PAW_R[1] + 19} ${PAW_R[0] + 12} ${PAW_R[1] + 12}`, 3.2, '#fff')}</g></g>`,
    ].join('') : '';
    const kol = (w, c) => `<g class="sleeve">${lineP2(fa, w, c)}</g>`;
    return `<g class="ua ua${k}" style="transform-origin:${sh[0]}px ${sh[1]}px">${ln(ua, 30)}
<g class="fa fa${k}" style="transform-origin:${el[0]}px ${el[1]}px">${props}${ln(fa, 28)}<circle cx="${pw[0]}" cy="${pw[1]}" r="16" fill="${INK}"/>${ln(fa, 22, FUR)}<g class="sl-coat">${ln(fa, 22, 'var(--coat,#ffd23c)')}</g><circle cx="${pw[0]}" cy="${pw[1]}" r="13" fill="${FUR}"/><ellipse cx="${pw[0]}" cy="${pw[1] + 3}" rx="7.5" ry="5.5" fill="${CREAM}"/>
<g class="fx fx-suds" style="transform-origin:${pw[0]}px ${pw[1]}px">${[[0, -12, 6], [-9, -4, 5], [8, 2, 4.5]].map(([x, y, r]) => `<circle cx="${pw[0] + x}" cy="${pw[1] + y}" r="${r}" fill="#f2faff" stroke="#8fc8f0" stroke-width="1.6"/>`).join('')}</g></g>
${ln(ua, 24, FUR)}<g class="sl-coat">${ln(ua, 24, 'var(--coat,#ffd23c)')}</g></g>`;
  };
  const lineP2 = ln;
  const leg = sg => {
    const k = sg > 0 ? 'L' : 'R', d = `M${M(sg, 82)} 186L${M(sg, 80)} 212`, fx = M(sg, 77);
    // giysiler ayağın çiziminin üstüne birebir oturur: konç bacak çizgisini, taban ayak elipsini (fx, 222) sarar
    const sx = Math.min(M(sg, 64), M(sg, 98)), konc = (y, h, c) => `<rect x="${sx}" y="${y}" width="34" height="${h}" rx="5" fill="${c}" ${K(2.6)}/>`;
    const taban = (c, ry = 15) => `<ellipse cx="${fx}" cy="223" rx="24" ry="${ry}" fill="${c}" ${K(2.6)}/>`;
    const bot = `<g class="wr w-bootsg">${taban('#ff6b57')}${konc(190, 34, '#ff6b57')}<ellipse cx="${fx}" cy="223" rx="22" ry="13" fill="#ff6b57"/><rect x="${sx}" y="190" width="34" height="9" rx="4" fill="#d94c3c" ${K(2.2)}/>${ln(`M${fx - 14} 234H${fx + 14}`, 3, '#d94c3c')}</g>`;
    const corap = `<g class="wr w-socksg">${taban('#fff', 14)}${konc(198, 24, '#fff')}<ellipse cx="${fx}" cy="223" rx="22" ry="12" fill="#fff"/><rect x="${sx + 1.5}" y="201" width="31" height="6" fill="#33b84a"/><rect x="${sx + 1.5}" y="211" width="31" height="5" fill="#33b84a"/></g>`;
    const ayk = `<g class="wr w-shoesg">${taban('#3d97ec', 14)}<path d="M${fx - 23} 228H${fx + 23}" stroke="#fff" stroke-width="5"/>${ln(`M${fx - 6} 214L${fx} 220M${fx + 2} 213L${fx + 8} 219`, 2.6, '#fff')}<ellipse cx="${fx}" cy="223" rx="24" ry="14" fill="none" ${K(2.6)}/></g>`;
    return `<g class="leg leg${k}" style="transform-origin:${M(sg, 82)}px 186px">${ln(d, 36)}<ellipse cx="${fx}" cy="222" rx="21" ry="14" fill="${INK}"/>${ln(d, 30, FUR)}<ellipse cx="${fx}" cy="222" rx="18" ry="11" fill="${FUR}"/>
<circle cx="${M(sg, 69)}" cy="226" r="3" fill="${CREAM}"/><circle cx="${fx}" cy="228.5" r="3.2" fill="${CREAM}"/><circle cx="${M(sg, 85)}" cy="226" r="3" fill="${CREAM}"/>${corap}${ayk}${bot}</g>`;
  };
  const sitLeg = sg => `<ellipse cx="${M(sg, 63)}" cy="200" rx="24" ry="19" fill="${FUR}" stroke="${INK}" stroke-width="3"/><ellipse cx="${M(sg, 62)}" cy="204" rx="13.5" ry="11" fill="${CREAM}"/>
<circle cx="${M(sg, 52)}" cy="189" r="4" fill="${CREAM}"/><circle cx="${M(sg, 61)}" cy="186" r="4" fill="${CREAM}"/><circle cx="${M(sg, 70)}" cy="188.5" r="4" fill="${CREAM}"/>`;
  const eye = x => `<ellipse cx="${x}" cy="76" rx="6.4" ry="7.6" fill="#2a2f57"/><circle cx="${x - 2.2}" cy="73" r="2.4" fill="#fff"/><circle cx="${x + 2.4}" cy="79.5" r="1.2" fill="#fff"/>`;
  const ray = (cx, cy, n, r1, r2) => Array.from({ length:n }, (_, i) => { const a = -Math.PI / 2 + (i - (n - 1) / 2) * .55; return `M${f1(cx + r1 * Math.cos(a))} ${f1(cy + r1 * Math.sin(a))}L${f1(cx + r2 * Math.cos(a))} ${f1(cy + r2 * Math.sin(a))}`; }).join('');
  const zed = (x, y, s) => `<path d="M${x} ${y}h${s}l-${s} ${s}h${s}" fill="none" stroke="#7d8fd8" stroke-width="${f1(s * .28)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const note = (x, y) => `<path d="M${x} ${y}v-16l12 -4v16" fill="none" ${K(2.4)}/><ellipse cx="${x - 3}" cy="${y}" rx="4.5" ry="3.5" fill="#8e5bd8" ${K(1.8)}/><ellipse cx="${x + 9}" cy="${y - 4}" rx="4.5" ry="3.5" fill="#8e5bd8" ${K(1.8)}/>`;
  const heart = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART.heart()}</g>`;
  return `<svg class="bearsvg" viewBox="0 0 200 250" aria-hidden="true">
<ellipse class="bshd" cx="100" cy="238" rx="54" ry="7" fill="${INK}" opacity=".13" style="transform-origin:100px 238px"/>
<g class="fx fx-dustL" style="transform-origin:${M(1, 77)}px 236px"><ellipse cx="${M(1, 52)}" cy="234" rx="10" ry="6" fill="#dfe4ef"/><ellipse cx="${M(1, 100)}" cy="236" rx="8" ry="5" fill="#dfe4ef"/></g>
<g class="fx fx-dustR" style="transform-origin:${M(-1, 77)}px 236px"><ellipse cx="${M(-1, 52)}" cy="234" rx="10" ry="6" fill="#dfe4ef"/><ellipse cx="${M(-1, 100)}" cy="236" rx="8" ry="5" fill="#dfe4ef"/></g>
<g class="kb"><g class="kbm" style="transform-origin:162px 222px"><circle cx="162" cy="222" r="16" fill="url(#aBall)" ${K(2.4)}/>${ln('M148 216Q162 224 176 216', 3.4, '#fff')}${ln('M149 229Q162 222 175 229', 3.4, '#ffd23c')}<ellipse cx="156" cy="214" rx="4" ry="2.6" fill="#fff" opacity=".6"/></g></g>
<g class="bbody" style="transform-origin:100px 238px">
<g class="pr h-pillow" transform="translate(150 104) rotate(28) scale(1.25)">${ART.pillow()}</g>
<g class="legs-stand">${leg(1)}${leg(-1)}</g>
<ellipse cx="100" cy="158" rx="47" ry="50" fill="url(#brFur)" stroke="${INK}" stroke-width="3"/>
<ellipse cx="100" cy="168" rx="31" ry="35" fill="${CREAM}"/>
<g class="wr w-coatg"><path d="M58 136Q60 112 100 110Q140 112 142 136L147 176Q148 204 124 207H76Q52 204 53 176Z" fill="var(--coat,#ffd23c)" ${K(3)}/>${ln('M100 112V206', 2.6, 'var(--coatd,#e8b417)')}<g fill="var(--coatd,#e8b417)"><circle cx="92" cy="140" r="3"/><circle cx="92" cy="160" r="3"/><circle cx="92" cy="180" r="3"/></g></g>
<g class="legs-sit">${sitLeg(1)}${sitLeg(-1)}</g>
<g class="wr w-bagg"><path d="M150 120Q170 132 168 168Q166 196 146 200L140 124Z" fill="#33b84a" ${K(2.6)}/>
<path d="M80 116Q74 150 84 200M120 116Q126 150 116 200" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M80 116Q74 150 84 200M120 116Q126 150 116 200" fill="none" stroke="#33b84a" stroke-width="8.5" stroke-linecap="round"/>
<path d="M79 152H121" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/><path d="M79 152H121" stroke="#2a9a3c" stroke-width="4" stroke-linecap="round"/><rect x="93" y="146" width="14" height="12" rx="3" fill="#ffd23c" ${K(2)}/></g>
<g class="wr w-scarfg"><path d="M64 122Q100 138 136 122L138 136Q100 152 62 136Z" fill="#33b84a" ${K(2.6)}/><path d="M112 138L120 176H106L102 140Z" fill="#33b84a" ${K(2.4)}/>${ln('M106 168H119M105 172H120', 2, '#fff')}</g>
<g class="pr h-book"><path d="M64 150Q82 142 100 150Q118 142 136 150V182Q118 174 100 182Q82 174 64 182Z" fill="#fff8ea" ${K(2.6)}/>${ln('M100 150V182', 2.4)}${ln('M72 158Q84 153 94 158M72 166Q84 161 94 166M106 158Q116 153 128 158M106 166Q116 161 128 166', 1.8, '#9aa6cc')}<path d="M62 152V184Q82 176 100 184Q118 176 138 184V152" fill="none" stroke="#8e5bd8" stroke-width="3.4" stroke-linejoin="round"/></g>
<g class="bhead" style="transform-origin:100px 127px">
<circle cx="58" cy="44" r="19" fill="url(#brFur)" stroke="${INK}" stroke-width="3"/><circle cx="58" cy="44" r="10" fill="#f4a7a0"/>
<circle cx="142" cy="44" r="19" fill="url(#brFur)" stroke="${INK}" stroke-width="3"/><circle cx="142" cy="44" r="10" fill="#f4a7a0"/>
<ellipse cx="100" cy="80" rx="54" ry="47" fill="url(#brFur)" stroke="${INK}" stroke-width="3"/>
<ellipse cx="70" cy="95" rx="8.5" ry="5.5" fill="#ff8a8a" opacity=".38"/><ellipse cx="130" cy="95" rx="8.5" ry="5.5" fill="#ff8a8a" opacity=".38"/>
<ellipse cx="100" cy="100" rx="24" ry="17" fill="${CREAM}" stroke="${INK}" stroke-width="2.4"/>
<ellipse cx="100" cy="92" rx="8.5" ry="6.2" fill="#3b2a2e"/><circle cx="97" cy="90" r="2" fill="#fff" opacity=".8"/>
<g class="fc fc-smile">${ln('M92 102Q96 107.5 100 102.5Q104 107.5 108 102', 2.4)}</g>
<g class="fc fc-big"><path d="M88 102.5Q100 104 112 102.5Q110 117 100 117Q90 117 88 102.5Z" fill="#7a2f3a" ${K(2.2)}/><path d="M93 112Q100 108 107 112Q104 116 100 116Q96 116 93 112Z" fill="#ff8a9a"/></g>
<g class="fc fc-frown">${ln('M91 110Q100 102 109 110', 2.6)}</g>
<g class="fc fc-o"><ellipse cx="100" cy="109" rx="5.5" ry="6.5" fill="#7a2f3a" ${K(2.2)}/></g>
<g class="fc fc-yawn"><ellipse cx="100" cy="110" rx="8" ry="9.5" fill="#7a2f3a" ${K(2.2)}/><ellipse cx="100" cy="115" rx="5" ry="3" fill="#ff8a9a"/></g>
<g class="fc fc-eyes">${eye(80)}${eye(120)}</g>
<g class="fc fc-closed">${ln('M73 77Q80 82 87 77M113 77Q120 82 127 77', 2.8)}</g>
<g class="fc fc-brows">${ln('M70 64L86 59M114 59L130 64', 2.8)}</g>
<g class="fc fc-tears"><path d="M76 86c2.5 4 3.5 6.5 3.5 8a3.5 3.5 0 0 1-7 0c0-1.5 1-4 3.5-8z" fill="#7cc8ff" stroke="#3d97ec" stroke-width="1.2"/><path d="M124 86c2.5 4 3.5 6.5 3.5 8a3.5 3.5 0 0 1-7 0c0-1.5 1-4 3.5-8z" fill="#7cc8ff" stroke="#3d97ec" stroke-width="1.2"/></g>
<g class="pr h-bandage" transform="translate(126 54) scale(.62)">${ART.bandage()}</g>
<g class="wr w-sunhatg" transform="translate(100 38) scale(2.3)">${ART.hat()}</g>
<g class="wr w-beanieg"><path d="M50 58C50 2 150 2 150 58Z" fill="#2f4a8a" ${K(3)}/><path d="M70 30Q84 14 100 12" fill="none" stroke="#5a78bd" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="46" y="50" width="108" height="18" rx="8" fill="#4f6db0" ${K(3)}/>${ln('M74 22V50M100 12V50M126 22V50', 2.6, '#1d3168')}${ln('M58 59H142', 2, '#7f9bd6')}<circle cx="100" cy="8" r="11" fill="#fff" ${K(2.6)}/></g>
<g class="wr w-sunglassesg" transform="translate(100 76) scale(1.32)">${ART.sunglasses()}</g>
</g>
${arm(1)}${arm(-1)}
<g class="fx fx-clap" style="transform-origin:100px 146px">${ln(ray(100, 146, 5, 20, 32), 4, '#ffb400')}</g>
<g class="fx fx-spin" style="transform-origin:100px 150px">${ln('M38 120Q30 160 46 196M162 120Q170 160 154 196', 4, '#8fb6ff')}${ln('M26 136Q22 160 30 182M174 136Q178 160 170 182', 3, '#bcd4ff')}</g>
<g class="fx fx-heart" style="transform-origin:100px 146px">${heart(100, 146, 1.1)}</g>
<g class="fx fx-hearts" style="transform-origin:100px 120px">${heart(60, 112, .8)}${heart(142, 104, .9)}${heart(100, 70, .7)}</g>
<g class="fx fx-spark" style="transform-origin:100px 110px">${ln('M136 96l8 -8M140 110h11M134 122l8 8M64 96l-8 -8M60 110h-11', 3.2, '#ffb400')}</g>
<g class="wr w-towelg"><path d="M56 128Q100 108 144 128L150 214Q100 226 50 214Z" fill="#ffb5a5" ${K(3)}/><path d="M53 168Q100 156 147 168M52 180Q100 168 148 180" fill="none" stroke="#fff" stroke-width="5"/><path d="M56 128Q100 146 144 128" fill="none" ${K(2.6)}/></g>
<g class="pr h-blanket"><path d="M46 178Q100 160 154 178L162 232Q140 244 100 240Q60 244 38 232Z" fill="#7cc2ff" ${K(3)}/><path d="M44 196Q100 180 156 196M41 216Q100 200 159 216" fill="none" stroke="#5aa8ec" stroke-width="4"/>${[[72, 206], [100, 192], [128, 206], [86, 228], [116, 226]].map(([x, y]) => `<path d="M${x} ${y - 6}l1.8 4 4.4.5-3.3 3 1 4.3-3.9-2.2-3.9 2.2 1-4.3-3.3-3 4.4-.5z" fill="#ffd23c"/>`).join('')}<path d="M46 178Q100 160 154 178" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M46 178Q100 160 154 178L162 232Q140 244 100 240Q60 244 38 232Z" fill="none" ${K(3)}/></g>
</g>
<g class="tb"><g class="tbm" style="transform-origin:196px 118px"><circle cx="196" cy="104" r="14" fill="url(#aBall)" ${K(2.4)}/>${ln('M184 99Q196 106 208 99', 3.2, '#fff')}</g></g>
<g class="fx fx-zzz">${zed(146, 34, 10)}${zed(162, 16, 13)}${zed(180, -6, 16)}</g>
<g class="fx fx-notes">${note(34, 60)}${note(160, 40)}</g>
</svg>`;
}

/* ---------- Ayının CSS'i (sayfaya bir kez eklenir) ---------- */
const CSS = `
.bearsvg{display:block;overflow:visible}
.bearsvg *{transform-box:view-box}
.bearsvg .ua,.bearsvg .fa,.bearsvg .leg,.bearsvg .bbody,.bearsvg .bhead{transition:transform .35s ease}
.bearsvg .fx{opacity:0}
.bearsvg .legs-sit,.bearsvg .pr,.bearsvg .wr,.bearsvg .sl-coat,.bearsvg .kb,.bearsvg .tb{display:none}
.bearsvg .fc{opacity:0}
.bearsvg .fc-smile,.bearsvg .fc-eyes{opacity:1}
@keyframes bFx{0%,30%{opacity:0;transform:scale(.6)}50%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.2)}}
@keyframes bRise{0%{opacity:0;transform:translateY(8px)}25%{opacity:1}100%{opacity:0;transform:translateY(-40px)}}

/* yüzler */
.f-happy .fc-smile{opacity:0} .f-happy .fc-big{opacity:1}
.f-sad .fc-smile{opacity:0} .f-sad .fc-frown,.f-sad .fc-brows,.f-sad .fc-tears{opacity:1}
.f-hurt .fc-smile{opacity:0} .f-hurt .fc-frown,.f-hurt .fc-brows{opacity:1}
.f-sleep .fc-eyes{opacity:0} .f-sleep .fc-closed{opacity:1}
.f-yawn .fc-eyes,.f-yawn .fc-smile{opacity:0} .f-yawn .fc-closed,.f-yawn .fc-yawn{opacity:1}
.f-o .fc-smile{opacity:0} .f-o .fc-o{opacity:1}
.f-cold .fc-smile{opacity:0} .f-cold .fc-frown,.f-cold .fc-brows{opacity:1}
.f-chew.go .fc-o{animation:bChew .5s 3} .f-chew.go .fc-smile{animation:bChew2 .5s 3}
@keyframes bChew{0%,100%{opacity:0}50%{opacity:1}}
@keyframes bChew2{0%,100%{opacity:1}50%{opacity:0}}

/* eşyalar ve giysiler */
.h-apple .h-apple,.h-glass .h-glass,.h-balloon .h-balloon,.h-comb .h-comb,.h-cookie .h-cookie,.h-cup .h-cup,.h-brush .h-brush,.h-spoon .h-spoon,.h-phone .h-phone,.h-umbrella .h-umbrella,.h-ball .h-ball,
.h-book .h-book,.h-pillow .h-pillow,.h-blanket .h-blanket,.h-bandage .h-bandage{display:inline}
.w-sunhat .w-sunhatg,.w-sunglasses .w-sunglassesg,.w-beanie .w-beanieg,.w-scarf .w-scarfg,.w-boots .w-bootsg,.w-shoes .w-shoesg,.w-socks .w-socksg,.w-towel .w-towelg{display:inline}
/* yemek: elma ağza her götürülüşte bir ısırık eksilir: bütün → bir ısırık → iki ısırık → koçan */
.bearsvg .food .st1,.bearsvg .food .st2,.bearsvg .food .st3{opacity:0}
.p-eat.go .food .st0{animation:bSt0 1.5s step-end forwards} .p-eat.go .food .st1{animation:bSt1 1.5s step-end forwards}
.p-eat.go .food .st2{animation:bSt2 1.5s step-end forwards} .p-eat.go .food .st3{animation:bSt3 1.5s step-end forwards}
@keyframes bSt0{0%{opacity:1}33%,100%{opacity:0}}
@keyframes bSt1{0%{opacity:0}33%{opacity:1}66%,100%{opacity:0}}
@keyframes bSt2{0%,33%{opacity:0}66%{opacity:1}100%{opacity:0}}
@keyframes bSt3{0%,66%{opacity:0}100%{opacity:1}}
.w-bag .w-bagg{display:inline}
.p-drum .uaR{transform:rotate(69deg)} .p-drum .faR{transform:rotate(-73deg)} .p-drum .uaL{transform:rotate(-69deg)} .p-drum .faL{transform:rotate(73deg)}
.p-drum.go .faR{animation:bBangR .3s ease-in-out 5} .p-drum.go .faL{animation:bBangL .3s ease-in-out 5 .15s}
@keyframes bBangR{50%{transform:rotate(-50deg)}} @keyframes bBangL{50%{transform:rotate(50deg)}}
.w-raincoat,.w-coat{--coat:#ffd23c;--coatd:#e8b417}
.w-coat{--coat:#5aa8ec;--coatd:#3d82cf}
.w-raincoat .w-coatg,.w-coat .w-coatg,.w-raincoat .sl-coat,.w-coat .sl-coat{display:inline}
.bearsvg .wr,.bearsvg .pr{animation:none}
.bearsvg .on-in{animation:bPop .4s ease-out}
@keyframes bPop{0%{opacity:0;transform:scale(.5)}70%{opacity:1;transform:scale(1.08)}100%{transform:scale(1)}}

/* el sallama, alkış, zıplama, dönme, oturma (Minik Şarkılar'dan) */
.p-wave .uaR{transform:rotate(-116deg)} .p-wave .faR{transform:rotate(-37deg)}
.p-wave.go .faR{animation:bWave .9s ease-in-out 2}
@keyframes bWave{0%,100%{transform:rotate(-37deg)}25%{transform:rotate(-8deg)}50%{transform:rotate(-62deg)}75%{transform:rotate(-14deg)}}
.p-clap .uaL{transform:rotate(25deg)}  .p-clap .faL{transform:rotate(-232deg)}
.p-clap .uaR{transform:rotate(-25deg)} .p-clap .faR{transform:rotate(232deg)}
.p-clap.go .uaL{animation:bClapUL .5s ease-in-out 3} .p-clap.go .faL{animation:bClapFL .5s ease-in-out 3}
.p-clap.go .uaR{animation:bClapUR .5s ease-in-out 3} .p-clap.go .faR{animation:bClapFR .5s ease-in-out 3}
.p-clap.go .fx-clap{animation:bFx .5s ease-out 3}
@keyframes bClapUL{0%,100%{transform:rotate(25deg)}45%,60%{transform:rotate(-5deg)}}
@keyframes bClapFL{0%,100%{transform:rotate(-232deg)}45%,60%{transform:rotate(-130deg)}}
@keyframes bClapUR{0%,100%{transform:rotate(-25deg)}45%,60%{transform:rotate(5deg)}}
@keyframes bClapFR{0%,100%{transform:rotate(232deg)}45%,60%{transform:rotate(130deg)}}
.p-jump .uaL{transform:rotate(30deg)} .p-jump .uaR{transform:rotate(-30deg)}
.p-jump.go .bbody{animation:bJump .6s ease-out 3} .p-jump.go .bshd{animation:bShd .6s ease-out 3}
.p-jump.go .uaL{animation:bUpL .6s ease-out 3} .p-jump.go .uaR{animation:bUpR .6s ease-out 3}
@keyframes bJump{0%,100%{transform:none}15%{transform:translateY(6px) scaleY(.94)}50%{transform:translateY(-46px)}85%{transform:translateY(0) scaleY(.96)}}
@keyframes bUpL{0%,100%{transform:rotate(30deg)}35%,65%{transform:rotate(136deg)}}
@keyframes bUpR{0%,100%{transform:rotate(-30deg)}35%,65%{transform:rotate(-136deg)}}
@keyframes bShd{50%{transform:scale(.55);opacity:.45}}
.p-sit .legs-stand,.p-sleep .legs-stand,.p-bath .legs-stand{display:none}
.p-sit .legs-sit,.p-sleep .legs-sit,.p-bath .legs-sit{display:inline}
.p-sit .bbody,.p-sleep .bbody{transform:translateY(24px)}
.p-sit .uaL{transform:rotate(-12deg)} .p-sit .faL{transform:rotate(-75deg)}
.p-sit .uaR{transform:rotate(12deg)}  .p-sit .faR{transform:rotate(75deg)}
.p-sit.go .bbody{animation:bSit .5s ease-out}
@keyframes bSit{0%{transform:translateY(0)}70%{transform:translateY(28px)}100%{transform:translateY(24px)}}

/* koşma */
.p-run .uaL{transform:rotate(-20deg)} .p-run .uaR{transform:rotate(20deg)}
.p-run.go .legL{animation:bRunA .44s ease-in-out 5} .p-run.go .legR{animation:bRunB .44s ease-in-out 5}
.p-run.go .uaL{animation:bSwA .44s ease-in-out 5} .p-run.go .uaR{animation:bSwB .44s ease-in-out 5}
.p-run.go .bbody{animation:bBob .22s ease-in-out 10}
.p-run.go .fx-dustL{animation:bFx .44s ease-out 5}
@keyframes bRunA{0%,100%{transform:rotate(0)}25%{transform:rotate(26deg)}75%{transform:rotate(-26deg)}}
@keyframes bRunB{0%,100%{transform:rotate(0)}25%{transform:rotate(-26deg)}75%{transform:rotate(26deg)}}
@keyframes bSwA{0%,100%{transform:rotate(-20deg)}25%{transform:rotate(-45deg)}75%{transform:rotate(25deg)}}
@keyframes bSwB{0%,100%{transform:rotate(20deg)}25%{transform:rotate(-25deg)}75%{transform:rotate(45deg)}}
@keyframes bBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

/* dans */
.p-dance .uaL{transform:rotate(120deg)} .p-dance .faL{transform:rotate(30deg)} .p-dance .uaR{transform:rotate(-40deg)}
.p-dance.go .bbody{animation:bSway 1.6s ease-in-out}
.p-dance.go .uaL{animation:bDL 1.6s ease-in-out} .p-dance.go .uaR{animation:bDR 1.6s ease-in-out}
.p-dance.go .fx-notes{animation:bRise 1.6s ease-out}
@keyframes bSway{0%,100%{transform:rotate(0)}20%,60%{transform:rotate(-9deg)}40%,80%{transform:rotate(9deg)}}
@keyframes bDL{0%,100%{transform:rotate(120deg)}20%,60%{transform:rotate(40deg)}40%,80%{transform:rotate(130deg)}}
@keyframes bDR{0%,100%{transform:rotate(-40deg)}20%,60%{transform:rotate(-130deg)}40%,80%{transform:rotate(-40deg)}}

/* göğüste kavuşan patiler: şarkı söyleme, el yıkama */
.p-chest .uaR,.p-sing .uaR,.p-wash .uaR{transform:rotate(4deg)} .p-chest .faR,.p-sing .faR,.p-wash .faR{transform:rotate(122deg)}
.p-chest .uaL,.p-sing .uaL,.p-wash .uaL{transform:rotate(-4deg)} .p-chest .faL,.p-sing .faL,.p-wash .faL{transform:rotate(-122deg)}
.p-sing .fc-smile{opacity:0} .p-sing .fc-o{opacity:1}
.p-sing.go .bhead{animation:bNod 1.6s ease-in-out} .p-sing.go .fx-notes{animation:bRise 1.6s ease-out}
@keyframes bNod{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
.p-wash.go .faR{animation:bRubR .32s ease-in-out 5} .p-wash.go .faL{animation:bRubL .32s ease-in-out 5}
.p-wash.go .fx-suds,.p-wash.done .fx-suds{opacity:1}
@keyframes bRubR{50%{transform:rotate(108deg)}}
@keyframes bRubL{50%{transform:rotate(-108deg)}}

/* ağıza: yeme, içme, diş fırçalama */
.p-eat .uaR,.p-drink .uaR,.p-brush .uaR,.p-spoon .uaR{transform:rotate(81deg)}
.p-eat .faR,.p-drink .faR,.p-brush .faR,.p-spoon .faR{transform:rotate(139deg)}
.p-eat.go .faR,.p-spoon.go .faR{animation:bNom .5s ease-in-out 3}
.p-eat.go .fc-o,.p-spoon.go .fc-o{animation:bChew .5s 3} .p-eat.go .fc-smile,.p-spoon.go .fc-smile{animation:bChew2 .5s 3}
@keyframes bNom{50%{transform:rotate(126deg)}}
.p-drink .bhead{transform:rotate(-5deg)}
.p-drink.go .bhead{animation:bTilt 1.4s ease-in-out} .p-drink.go .faR{animation:bSip 1.4s ease-in-out}
@keyframes bTilt{0%,100%{transform:rotate(-5deg)}35%,70%{transform:rotate(-12deg)}}
@keyframes bSip{0%,100%{transform:rotate(139deg)}35%,70%{transform:rotate(150deg)}}
.p-brush .fc-smile{opacity:0} .p-brush .fc-big{opacity:1}
.p-brush.go .brm{animation:bBrush .28s ease-in-out 6} .p-brush.go .faR{animation:bBrushA .28s ease-in-out 6} .p-brush.go .fx-spark{animation:bFx 1.7s ease-out}
@keyframes bBrush{50%{transform:translateX(6px)}}
@keyframes bBrushA{50%{transform:rotate(136deg)}}
.p-comb .uaR{transform:rotate(-102deg)} .p-comb .faR{transform:rotate(-91deg)}
.p-comb.go .cmb{animation:bComb .4s ease-in-out 4}
@keyframes bComb{50%{transform:translateX(12px)}}

/* uyku: oturur, başı yana düşer, gözler kapalı */
.p-sleep .fc-eyes{opacity:0} .p-sleep .fc-closed{opacity:1}
.p-sleep .bhead{transform:rotate(12deg)}
.p-sleep .uaL{transform:rotate(-36deg)} .p-sleep .faL{transform:rotate(-62deg)}
.p-sleep .uaR{transform:rotate(36deg)}  .p-sleep .faR{transform:rotate(62deg)}
.p-sleep.go .fx-zzz{animation:bRise 2s ease-out 2}
.p-sleep.go .bbody{animation:bBreath 2s ease-in-out 2}
@keyframes bBreath{0%,100%{transform:translateY(24px)}50%{transform:translateY(24px) scaleY(1.025)}}

/* tekme */
.p-kick .kb{display:inline}
.p-kick.go .legR{animation:bKick .6s ease-out}
.p-kick.go .kbm{animation:bBallK 1.6s ease-out}
@keyframes bKick{0%,100%{transform:rotate(0)}35%{transform:rotate(-48deg)}55%{transform:rotate(-30deg)}}
@keyframes bBallK{0%,25%{transform:none;opacity:1}65%{transform:translate(100px,-70px) rotate(360deg);opacity:0}66%{transform:none;opacity:0}100%{transform:none;opacity:1}}

/* atma: kol arkada top elde → kol öne, top uçar */
.p-throw .h-ball{display:inline}
.p-throw .uaR{transform:rotate(-139deg)} .p-throw .faR{transform:rotate(2deg)}
.p-throw .tb{display:inline} .p-throw .tbm{opacity:0}
.p-throw.go .uaR{animation:bThrowU .8s ease-in-out} .p-throw.go .faR{animation:bThrowF .8s ease-in-out}
.p-throw.go .pball{animation:bHide .8s step-end} .p-throw.go .tbm{animation:bBallT 1.1s ease-out}
@keyframes bThrowU{0%{transform:rotate(-139deg)}30%{transform:rotate(-165deg)}55%,85%{transform:rotate(-67deg)}100%{transform:rotate(-139deg)}}
@keyframes bThrowF{0%{transform:rotate(2deg)}30%{transform:rotate(-20deg)}55%,85%{transform:rotate(-35deg)}100%{transform:rotate(2deg)}}
@keyframes bHide{0%{opacity:1}50%{opacity:0}95%{opacity:0}100%{opacity:1}}
@keyframes bBallT{0%,45%{opacity:0;transform:none}50%{opacity:1;transform:none}100%{opacity:0;transform:translate(80px,-110px)}}

/* sarılma (sevgi, üşüme), kitap, telefon, şemsiye, karın, ağlama, uzanma, gerinme, eller yukarı */
.p-hug .uaR,.p-shiver .uaR{transform:rotate(115deg)} .p-hug .faR,.p-shiver .faR{transform:rotate(-49deg)}
.p-hug .uaL,.p-shiver .uaL{transform:rotate(-115deg)} .p-hug .faL,.p-shiver .faL{transform:rotate(49deg)}
.p-hug.go .bbody{animation:bSqueeze .9s ease-in-out} .p-hug.go .fx-hearts{animation:bRise 1.6s ease-out}
@keyframes bSqueeze{0%,100%{transform:none}40%,60%{transform:scale(1.04,.97)}}
.p-shiver.go .bbody{animation:bShiver .12s linear 10}
@keyframes bShiver{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}
.p-read .uaR{transform:rotate(-22deg)} .p-read .faR{transform:rotate(99deg)}
.p-read .uaL{transform:rotate(22deg)}  .p-read .faL{transform:rotate(-99deg)}
.p-read .bhead{transform:rotate(4deg) translateY(4px)}
.p-phone .uaR{transform:rotate(-102deg)} .p-phone .faR{transform:rotate(-91deg)}
.p-umbrella .uaR{transform:rotate(-26deg)} .p-umbrella .faR{transform:rotate(-136deg)}
.p-tummy .uaR{transform:rotate(69deg)} .p-tummy .faR{transform:rotate(-73deg)}
.p-tummy .uaL{transform:rotate(-69deg)} .p-tummy .faL{transform:rotate(73deg)}
.p-tummy.go .faR{animation:bPat .4s ease-in-out 3}
@keyframes bPat{50%{transform:rotate(-60deg)}}
.p-cry .uaR{transform:rotate(120deg)} .p-cry .faR{transform:rotate(104deg)}
.p-cry .uaL{transform:rotate(-120deg)} .p-cry .faL{transform:rotate(-104deg)}
.p-cry.go .bbody{animation:bSob .5s ease-in-out 3}
@keyframes bSob{50%{transform:translateY(3px)}}
.p-give .uaR{transform:rotate(-25deg)} .p-give .faR{transform:rotate(-55deg)}
.p-stretch .uaR{transform:rotate(-129deg)} .p-stretch .uaL{transform:rotate(129deg)}
.p-stretch .fc-eyes,.p-stretch .fc-smile{opacity:0} .p-stretch .fc-closed,.p-stretch .fc-yawn{opacity:1}
.p-up .uaR{transform:rotate(-145deg)} .p-up .faR{transform:rotate(-14deg)}
.p-up .uaL{transform:rotate(145deg)}  .p-up .faL{transform:rotate(14deg)}
.p-up.go .bbody{animation:bTip .5s ease-in-out 2}
@keyframes bTip{50%{transform:translateY(-8px)}}
/* banyoda: oturur, kollar kenarda */
.p-bath .bbody{transform:translateY(24px)}
.p-bath .uaL{transform:rotate(40deg)} .p-bath .faL{transform:rotate(-120deg)}
.p-bath .uaR{transform:rotate(-40deg)} .p-bath .faR{transform:rotate(120deg)}
.p-bath.hands .uaL{transform:rotate(-4deg)} .p-bath.hands .faL{transform:rotate(-122deg)}
.p-bath.hands .uaR{transform:rotate(4deg)} .p-bath.hands .faR{transform:rotate(122deg)}
.p-bath.hands.go .faR{animation:bRubR .32s ease-in-out 5} .p-bath.hands.go .faL{animation:bRubL .32s ease-in-out 5}
.p-bath.hands.go .fx-suds{opacity:1}
@media (prefers-reduced-motion:reduce){.bearsvg *{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;

/* Ayının sınıflarını ayarlar: duruş (p-), yüz (f-), elde/üstte (h-), giysiler (w-) korunur ya da değişir. */
function setBear(svg, { pose, face, hold, wear } = {}) {
  if (!svg) return;
  const keep = [...svg.classList].filter(c => !(pose !== undefined && /^p-/.test(c)) && !(face !== undefined && /^f-/.test(c))
    && !(hold !== undefined && /^h-/.test(c)) && !(wear !== undefined && /^w-/.test(c)) && c !== 'go' && c !== 'done');
  svg.setAttribute('class', [...keep, pose && 'p-' + pose, face && 'f-' + face, ...(hold ? [].concat(hold).map(h => 'h-' + h) : []),
    ...(wear ? [].concat(wear).map(w => 'w-' + w) : [])].filter(Boolean).join(' '));
}
function replay(el, cls = 'go') { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); }

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('ayi-css')) return;
  const st = document.createElement('style'); st.id = 'ayi-css'; st.textContent = CSS; document.head.appendChild(st);
  const d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  d.setAttribute('width', '0'); d.setAttribute('height', '0'); d.setAttribute('aria-hidden', 'true');
  d.style.position = 'absolute';
  d.innerHTML = `<defs>${DEFS}</defs>`;
  document.body.prepend(d);
}

root.AYI = { INK, FUR, CREAM, ART, VB, icon, bearSVG, setBear, replay, ensureCss, ln, K, f1 };
})(typeof window !== 'undefined' ? window : globalThis);
