/* Minik Zıtlar çizimleri: zıt çiftlerinin kart resimleri, yapboz parçaları ve kartlar.
   ayi.js'ten sonra yüklenir; ayıyı ve ortak eşyaları (güneş, kardan adam, kapı, lamba, balon, kutu) oradan alır.
   Her resim kendi merkezinde, yaklaşık 110×90 birimlik bir alana çizilir; kart bu alanı ölçekler.
   Durumu olan çizimler (kapı, lamba) durağan kartta satır içi stille sabitlenir: CSS'te .gsvg içi kurallar
   olmasa da (ana sayfa, çıkartma) doğru görünsün. Hareket eden her şey iç gruptadır (bkz. ayi.js başı). */
(function (root) {
'use strict';

const { INK, ART, ln, K, f1, bearSVG } = root.AYI;

const ZDEFS = `<linearGradient id="zEle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3cde0"/><stop offset="1" stop-color="#93a1bd"/></linearGradient>
<linearGradient id="zMouse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ccd4"/><stop offset="1" stop-color="#a99aa8"/></linearGradient>
<linearGradient id="zCat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbf72"/><stop offset="1" stop-color="#f29a3e"/></linearGradient>
<linearGradient id="zDog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcb6"/><stop offset="1" stop-color="#ddb886"/></linearGradient>
<linearGradient id="zDogWet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c09a"/><stop offset="1" stop-color="#b89466"/></linearGradient>
<linearGradient id="zBun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e6f0"/></linearGradient>
<linearGradient id="zShell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd06a"/><stop offset="1" stop-color="#3f9e48"/></linearGradient>
<linearGradient id="zDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#d7f1ff"/></linearGradient>
<linearGradient id="zNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2550"/><stop offset="1" stop-color="#3a4a8c"/></linearGradient>
<linearGradient id="zWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6dcff"/><stop offset="1" stop-color="#4b9fe3"/></linearGradient>
<linearGradient id="zRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7f6b"/><stop offset="1" stop-color="#e2523f"/></linearGradient>
<radialGradient id="zWarm" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffe08a"/></radialGradient>
<linearGradient id="zBack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb2ff"/><stop offset="1" stop-color="#4a7fe0"/></linearGradient>`;

const eye = (x, y, r = 3.4) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * 1.2)}" fill="#2a2f57"/><circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .45)}" r="${f1(r * .38)}" fill="#fff"/>`;
const cheek = (x, y, rx = 4, ry = 2.4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ff8ac0" opacity=".6"/>`;
/* İçi renkli, dışı koyu konturlu kalın çizgi (hortum, kuyruk, kol). */
const tube = (d, w, c) => ln(d, w + 4.5) + ln(d, w, c);
const grass = (y, x0 = -56, x1 = 56) => `<path d="M${x0} ${y}Q0 ${y - 7} ${x1} ${y}V${y + 10}H${x0}Z" fill="#8fd16a" ${K(2.2)}/>`
  + [x0 + 12, x0 + 40, x1 - 30, x1 - 10].map(x => ln(`M${x} ${y - 2}l-2 -6M${x + 3} ${y - 2}l2 -7`, 2, '#4fae3e')).join('');
const drop = (x, y, s = 1) => `<path d="M${x} ${y - 7 * s}C${f1(x + 4 * s)} ${f1(y - 1 * s)} ${f1(x + 5 * s)} ${f1(y + 2 * s)} ${x} ${f1(y + 5 * s)}C${f1(x - 5 * s)} ${f1(y + 2 * s)} ${f1(x - 4 * s)} ${f1(y - 1 * s)} ${x} ${f1(y - 7 * s)}Z" fill="#7cc8ff" ${K(1.6)}/>`;
const star = (x, y, r, c = '#ffe680') => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + f1(x + Math.cos(a) * d) + ' ' + f1(y + Math.sin(a) * d); } return `<path d="${p}Z" fill="${c}" ${K(1.6)}/>`; };
const noString = a => a.replace(/<path d="M0 34Q[^"]*"[^>]*>/, '');

/* ---------- Hayvanlar ---------- */
function elephant() {
  const leg = (x, c) => `<path d="M${x} 8V36Q${x} 42 ${x + 6} 42H${x + 10}Q${x + 16} 42 ${x + 16} 36V8Z" fill="${c}" ${K(2.4)}/>${ln(`M${x + 3} 38.5Q${x + 8} 36.5 ${x + 13} 38.5`, 2, '#eef2f9')}`;
  return `${tube('M-44 -4Q-52 2 -50 12', 2.4, '#93a1bd')}<path d="M-52 10l-4 8 8 -2z" fill="${INK}"/>`
    + leg(-40, '#8592ad') + leg(0, '#8592ad')
    + leg(-28, 'url(#zEle)') + leg(12, 'url(#zEle)')
    + `<ellipse cx="-8" cy="0" rx="40" ry="28" fill="url(#zEle)" ${K()}/>`
    + `<path d="M-30 -20Q-10 -30 12 -24" fill="none" stroke="#dbe2ee" stroke-width="4" stroke-linecap="round"/>`
    + tube('M44 -4Q54 6 51 20Q49 28 57 28', 9, '#a7b3c9')
    + ln('M47 6l4 1M49 13l4 0M48 20l4 -1', 1.6, '#7d8aa6')
    + `<circle cx="30" cy="-12" r="21" fill="url(#zEle)" ${K()}/>`
    + `<path d="M24 -26Q4 -30 2 -10Q1 8 18 12Q28 6 26 -8Z" fill="#a3afc6" ${K(2.6)}/><path d="M20 -20Q9 -21 8 -9Q8 2 17 5Q21 0 20 -8Z" fill="#f3b8c8"/>`
    + eye(36, -15, 3.4) + cheek(42, -5) + ln('M31 -24Q35 -26 39 -23', 2) + ln('M37 1Q41 4 45 1', 2);
}
function mouse() {
  return `${tube('M-24 10Q-38 16 -42 4Q-45 -6 -36 -8', 1.8, '#f0a7b4')}`
    + `<ellipse cx="-8" cy="15" rx="5" ry="3" fill="#f0a7b4" ${K(1.8)}/><ellipse cx="12" cy="15" rx="5" ry="3" fill="#f0a7b4" ${K(1.8)}/>`
    + `<path d="M-26 12Q-30 -10 -4 -14Q16 -16 26 0Q32 8 26 12Q8 17 -26 12Z" fill="url(#zMouse)" ${K(2.4)}/>`
    + `<circle cx="6" cy="-14" r="11" fill="url(#zMouse)" ${K(2.4)}/><circle cx="6" cy="-14" r="6.5" fill="#f6b6c4"/>`
    + `<circle cx="31" cy="5" r="3.6" fill="#ff7f9e" ${K(1.6)}/>` + eye(18, -2, 2.8) + cheek(22, 6, 3, 1.8)
    + ln('M28 8L40 6M28 10L40 12', 1.2, '#7d6f7c') + ln('M-14 -6Q-6 -10 2 -8', 2.4, '#e9e2e8');
}
/* Oturan kedi (ön görünüş); parça parça: kutu içindeki hâli için gövde ve baş ayrı. */
const catTail = () => tube('M16 30Q34 30 34 14Q34 4 28 2', 5, '#f2a24a') + ln('M30 22l4 2M33 13l4 -1', 2, '#d97a24');
const catBody = () => `<path d="M-18 34Q-22 6 -10 -2H10Q22 6 18 34Z" fill="url(#zCat)" ${K()}/><path d="M-8 6Q0 2 8 6Q10 22 0 30Q-10 22 -8 6Z" fill="#fff3e2"/>`
  + ln('M-16 14l5 1M-17 22l6 0M16 14l-5 1M17 22l-6 0', 2.2, '#d97a24')
  + `<ellipse cx="-9" cy="33" rx="7" ry="4.5" fill="#ffd8a6" ${K(2.2)}/><ellipse cx="9" cy="33" rx="7" ry="4.5" fill="#ffd8a6" ${K(2.2)}/>`;
const catHead = () => `<path d="M-19 -18L-21 -40L-6 -29ZM19 -18L21 -40L6 -29Z" fill="url(#zCat)" ${K(2.4)}/><path d="M-17 -23L-18 -35L-10 -29ZM17 -23L18 -35L10 -29Z" fill="#ffb3c0"/>`
  + `<ellipse cx="0" cy="-16" rx="22" ry="18" fill="url(#zCat)" ${K()}/>` + ln('M-6 -33L-4 -26M0 -34V-27M6 -33L4 -26', 2.4, '#d97a24')
  + eye(-8, -17, 3.4) + eye(8, -17, 3.4) + `<path d="M-2.6 -10H2.6L0 -7Z" fill="#ff7f9e" ${K(1.4)}/>` + ln('M0 -7Q-3 -3 -6 -5M0 -7Q3 -3 6 -5', 1.8)
  + cheek(-14, -8) + cheek(14, -8) + ln('M-12 -9L-26 -11M-12 -7L-25 -4M12 -9L26 -11M12 -7L25 -4', 1.2, '#7a5a3a');
const catPaws = () => `<ellipse cx="-12" cy="0" rx="7.5" ry="5" fill="#ffd8a6" ${K(2.2)}/><ellipse cx="12" cy="0" rx="7.5" ry="5" fill="#ffd8a6" ${K(2.2)}/>${ln('M-14 -2V2M-10 -2V2M10 -2V2M14 -2V2', 1.3)}`;
const cat = () => catTail() + catBody() + catHead();
/* Oturan köpek; ıslakken tüyleri yatık ve koyu, kuruyken kabarık. */
function dog(wet) {
  const fur = wet ? 'url(#zDogWet)' : 'url(#zDog)';
  const fluff = wet ? '' : `<path d="M-20 4Q-26 0 -22 -6M20 4Q26 0 22 -6" fill="none" ${K(2.2)}/>`;
  return `${tube(wet ? 'M16 32Q30 34 34 26' : 'M16 28Q30 24 30 8', 4.6, wet ? '#c8a676' : '#e6c597')}`
    + `<path d="M-18 36Q-22 6 -10 -2H10Q22 6 18 36Z" fill="${fur}" ${K()}/>${fluff}`
    + `<path d="M-8 8Q0 4 8 8Q9 24 0 31Q-9 24 -8 8Z" fill="#fff8ec"/>`
    + `<ellipse cx="-9" cy="35" rx="7" ry="4.5" fill="#fff8ec" ${K(2.2)}/><ellipse cx="9" cy="35" rx="7" ry="4.5" fill="#fff8ec" ${K(2.2)}/>`
    + `<ellipse cx="0" cy="-15" rx="21" ry="18" fill="${fur}" ${K()}/>`
    + `<ellipse cx="7" cy="-19" rx="8" ry="7" fill="#b07a4a" opacity=".55"/>`
    + `<path d="${wet ? 'M-17 -26Q-30 -22 -28 0Q-20 4 -16 -10Z' : 'M-17 -28Q-32 -30 -30 -8Q-22 -4 -16 -14Z'}" fill="#9c6a3e" ${K(2.4)}/>`
    + `<path d="${wet ? 'M17 -26Q30 -22 28 0Q20 4 16 -10Z' : 'M17 -28Q32 -30 30 -8Q22 -4 16 -14Z'}" fill="#9c6a3e" ${K(2.4)}/>`
    + `<ellipse cx="0" cy="-7" rx="10" ry="7.5" fill="#fff8ec" ${K(2)}/><ellipse cx="0" cy="-10" rx="4.4" ry="3.2" fill="${INK}"/>`
    + ln('M0 -7V-4Q-3 -1 -6 -3M0 -4Q3 -1 6 -3', 1.8) + eye(-8, -19, 3.2) + eye(8, -19, 3.2) + cheek(-14, -9, 3.4, 2) + cheek(14, -9, 3.4, 2)
    + (wet ? '' : `<path d="M-2 -2Q0 6 4 4Q6 0 3 -2Z" fill="#ff8a9e" ${K(1.4)}/>`);
}
function rabbit() {
  return ln('M-64 -4H-40M-70 8H-44M-60 20H-38', 3, '#9ab0d6')
    + `<circle cx="-38" cy="26" r="6" fill="#eef1f8" ${K(1.8)}/><circle cx="-46" cy="22" r="4" fill="#eef1f8" ${K(1.6)}/>`
    + `<path d="M-30 16Q-46 22 -40 30Q-30 34 -20 26Z" fill="url(#zBun)" ${K(2.2)}/>`
    + `<circle cx="-34" cy="-4" r="7" fill="#fff" ${K(2.2)}/>`
    + `<path d="M-30 6Q-34 -14 -6 -16Q18 -16 20 2Q18 18 -6 20Q-26 22 -30 6Z" fill="url(#zBun)" ${K()}/>`
    + `<path d="M12 18Q26 20 34 24Q30 30 14 26Z" fill="url(#zBun)" ${K(2.2)}/>`
    + `<path d="M16 -24Q10 -50 -4 -54Q-10 -40 6 -20Z" fill="url(#zBun)" ${K(2.4)}/><path d="M12 -26Q8 -44 0 -48Q-3 -38 7 -24Z" fill="#ffc4d2"/>`
    + `<path d="M22 -22Q24 -48 36 -54Q42 -38 28 -18Z" fill="url(#zBun)" ${K(2.4)}/><path d="M25 -24Q28 -42 35 -47Q37 -36 28 -22Z" fill="#ffc4d2"/>`
    + `<ellipse cx="26" cy="-8" rx="17" ry="15" fill="url(#zBun)" ${K()}/>` + eye(31, -11, 3) + `<circle cx="42" cy="-4" r="2.8" fill="#ff7f9e" ${K(1.2)}/>`
    + cheek(34, -1, 3.4, 2) + ln('M40 -1L50 -3M40 1L50 3', 1.2, '#8a94b8')
    + `<path d="M4 16Q10 28 -2 30Q-8 26 0 18Z" fill="url(#zBun)" ${K(2.2)}/>`;
}
function turtle() {
  return `<path d="M-40 16Q-50 14 -52 8" fill="none" ${K(2.4)}/>`
    + `<path d="M-30 14Q-34 26 -26 28Q-18 28 -18 16ZM14 14Q12 26 20 28Q28 28 26 14Z" fill="#9ad67e" ${K(2.2)}/>`
    + `<path d="M24 0Q36 -8 44 -6Q56 -4 54 8Q52 16 40 14Q30 12 24 10Z" fill="#9ad67e" ${K()}/>`
    + eye(46, 0, 3) + ln('M48 8Q51 10 53 8', 1.8) + cheek(42, 8, 3, 1.8)
    + `<path d="M-44 16Q-44 -26 -6 -28Q32 -28 32 16Z" fill="url(#zShell)" ${K()}/>`
    + `<path d="M-20 -14L-6 -20L8 -14L8 0L-6 6L-20 0Z" fill="#b7e59a" ${K(2)}/>`
    + ln('M-20 -14L-32 -6M8 -14L20 -6M-20 0L-34 10M8 0L22 10M-6 6V16', 2, '#2f7d3a')
    + `<path d="M-46 16H34Q36 22 30 22H-42Q-48 22 -46 16Z" fill="#ffd56a" ${K(2.2)}/>`;
}
/* ---------- Eşyalar ve yerler ---------- */
function flower(h) {
  const top = 34 - h;
  return grass(34, -36, 36)
    + tube(`M0 34V${top}`, 4.4, '#4fae3e')
    + `<path d="M0 ${f1(34 - h * .35)}Q-18 ${f1(30 - h * .35)} -20 ${f1(20 - h * .35)}Q-6 ${f1(20 - h * .35)} 0 ${f1(30 - h * .35)}Z" fill="#7fd65a" ${K(2)}/>`
    + (h > 40 ? `<path d="M0 ${f1(34 - h * .65)}Q18 ${f1(30 - h * .65)} 20 ${f1(20 - h * .65)}Q6 ${f1(20 - h * .65)} 0 ${f1(30 - h * .65)}Z" fill="#7fd65a" ${K(2)}/>` : '')
    + Array.from({ length:8 }, (_, i) => { const a = i * Math.PI / 4; return `<ellipse cx="${f1(Math.cos(a) * 12)}" cy="${f1(top + Math.sin(a) * 12)}" rx="8" ry="5.5" transform="rotate(${i * 45} ${f1(Math.cos(a) * 12)} ${f1(top + Math.sin(a) * 12)})" fill="#ffc425" ${K(1.8)}/>`; }).join('')
    + `<circle cx="0" cy="${top}" r="9" fill="#b9733a" ${K(2)}/>` + `<circle cx="-3" cy="${top - 2}" r="1.5" fill="${INK}"/><circle cx="3" cy="${top - 2}" r="1.5" fill="${INK}"/>` + ln(`M-3 ${top + 2.5}Q0 ${top + 5} 3 ${top + 2.5}`, 1.6);
}
function house(night) {
  return `<path d="M-34 0H34V40H-34Z" fill="${night ? '#c9b48c' : '#fff1d0'}" ${K()}/>`
    + `<path d="M-44 4L0 -34L44 4Z" fill="url(#zRoof)" ${K()}/>` + `<rect x="18" y="-30" width="10" height="16" fill="#b7745a" ${K(2)}/>`
    + `<path d="M-8 40V18Q-8 12 0 12Q8 12 8 18V40Z" fill="#4aa3e8" ${K(2.2)}/><circle cx="4" cy="27" r="1.6" fill="#ffd23c"/>`
    + `<rect x="-28" y="10" width="14" height="14" rx="2" fill="${night ? '#ffd84a' : '#cdeeff'}" ${K(2)}/>${ln('M-21 10V24M-28 17H-14', 1.6, night ? '#e0a516' : '#fff')}`
    + `<rect x="14" y="10" width="14" height="14" rx="2" fill="${night ? '#ffd84a' : '#cdeeff'}" ${K(2)}/>${ln('M21 10V24M14 17H28', 1.6, night ? '#e0a516' : '#fff')}`
    + (night ? `<g opacity=".5"><circle cx="-21" cy="17" r="14" fill="#fff3a0" opacity=".35"/><circle cx="21" cy="17" r="14" fill="#fff3a0" opacity=".35"/></g>` : '');
}
function moon() {
  return `<path d="M6 -19.1A20 20 0 1 0 6 19.1A24 24 0 0 1 6 -19.1Z" fill="#ffe680" ${K(2.2)}/>${ln('M-14 -4Q-11 -1.6 -8 -4', 1.8)}${cheek(-11, 3, 2.6, 1.6)}`;
}
function glass(full) {
  const body = 'M-24 -40H24L19 36Q18 42 12 42H-12Q-18 42 -19 36Z';
  return `<ellipse cx="0" cy="44" rx="30" ry="5" fill="rgba(34,48,94,.12)"/>`
    + `<path d="${body}" fill="#f3fbff" ${K()}/>`
    + (full ? `<path d="M-22.6 -26H22.6L19 36Q18 42 12 42H-12Q-18 42 -19 36Z" fill="url(#zWater)" opacity=".9"/><ellipse cx="0" cy="-26" rx="22.6" ry="4.5" fill="#c9ecff" ${K(1.4)}/>`
      + `<circle cx="-8" cy="10" r="2.6" fill="#e6f6ff"/><circle cx="6" cy="22" r="2" fill="#e6f6ff"/><circle cx="9" cy="-4" r="2.2" fill="#e6f6ff"/>`
      : `<ellipse cx="0" cy="38" rx="13" ry="2.6" fill="#d8eefc"/>`)
    + `<path d="${body}" fill="none" ${K()}/><ellipse cx="0" cy="-40" rx="24" ry="5" fill="none" ${K(2.4)}/>` + ln('M-16 -30L-12 30', 3.4, 'rgba(255,255,255,.8)');
}
const lampAs = on => ART.lamp().replace('class="lightglow"', `class="lightglow" style="opacity:${on ? 1 : 0}"`).replace('class="shade-on"', `class="shade-on" style="opacity:${on ? 1 : 0}"`);
const doorAs = open => open ? ART.door().replace('fill="#2b2f4a"', 'fill="url(#zWarm)"').replace('class="dleaf"', 'class="dleaf" transform="scale(.16 1)"') : ART.door();
const bearAs = (cls, x, y, w) => bearSVG().replace('<svg class="bearsvg"', `<svg class="bearsvg ${cls}" x="${x}" y="${y}" width="${w}" height="${f1(w * 1.25)}"`);
const zzz = (x, y) => `<g fill="none" stroke="#5d6fb5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M${x} ${y}h8l-8 9h8"/><path d="M${x + 12} ${y - 12}h6l-6 7h6"/></g>`;

/* Kart resimleri. bg: kart zemini; her biri merkezde yaklaşık 110×90. */
const PIC = {
  big:   { bg:'#eaf6ff', art:() => `<g transform="scale(.98)">${elephant()}</g>` },
  small: { bg:'#eaf6ff', art:() => `<g transform="translate(0 18) scale(.62)">${mouse()}</g>` },
  tall:  { bg:'#f1fbe9', art:() => `<g transform="translate(0 4)">${flower(78)}</g>` },
  short: { bg:'#f1fbe9', art:() => `<g transform="translate(0 4)">${flower(22)}</g>` },
  hot:   { bg:'#fff1d6', art:() => `<g transform="scale(.9)">${ART.sun()}</g>` + ln('M-44 30q4 -5 0 -10t0 -10M44 30q4 -5 0 -10t0 -10', 2.6, '#ff8a3d') },
  cold:  { bg:'#eef6ff', art:() => `<g transform="translate(0 2) scale(.95)">${ART.snowy()}</g>` + [[-36, -30], [34, -22], [-30, 20], [38, 22]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(1.1)">${ART.flake()}</g>`).join('') },
  up:    { bg:'url(#zDay)', art:() => `<g transform="translate(0 -30) scale(.5)">${ART.balloon()}</g>` + ln('M-30 -14l-6 -6M-30 -6l-8 0M30 -14l6 -6M30 -6l8 0', 2.4, '#ffffff') + grass(36) },
  down:  { bg:'url(#zDay)', art:() => grass(36) + tube('M4 33Q14 38 26 34Q36 30 44 35', 1.2, '#8a94b8') + `<g transform="translate(0 14) scale(.58)">${noString(ART.balloon())}</g>` },
  in:    { bg:'#fff6ea', art:() => `<g transform="translate(0 6)"><g transform="translate(0 6) scale(1.05)">${ART.boxBack()}</g><g transform="translate(0 -6)">${catHead()}</g><g transform="translate(0 6) scale(1.05)">${ART.boxFront()}</g><g transform="translate(0 -9)">${catPaws()}</g></g>` },
  out:   { bg:'#fff6ea', art:() => `<g transform="translate(24 16) scale(.62)">${ART.boxBack()}${ART.boxFront()}</g><g transform="translate(-22 -2) scale(.9)">${cat()}</g>` },
  open:  { bg:'#ffe9c9', art:() => `<g transform="translate(0 -2) scale(.5)">${doorAs(true)}</g>` },
  closed:{ bg:'#ffe9c9', art:() => `<g transform="translate(0 -2) scale(.5)">${doorAs(false)}</g>` },
  on:    { bg:'#fff4cf', art:() => `<g transform="translate(0 6) scale(.9)">${lampAs(true)}</g>` },
  off:   { bg:'#3a4378', art:() => `<g transform="translate(0 6) scale(.9)">${lampAs(false)}</g>` },
  day:   { bg:'url(#zDay)', art:() => `<g transform="translate(30 -30) scale(.32)">${ART.sun()}</g><g transform="translate(-30 -32) scale(.34)">${ART.cloud()}</g><g transform="translate(0 8)">${house(false)}</g>` + grass(48, -60, 60) },
  night: { bg:'url(#zNight)', art:() => `<g transform="translate(-32 -30) scale(.8)">${moon()}</g>${star(4, -40, 4)}${star(30, -34, 6)}${star(48, -44, 3.4)}<g transform="translate(0 8)">${house(true)}</g>` + `<path d="M-60 48Q0 41 60 48V58H-60Z" fill="#3f7d4a" ${K(2.2)}/>` },
  full:  { bg:'#eef8ff', art:() => `<g transform="scale(.92)">${glass(true)}</g>` },
  empty: { bg:'#eef8ff', art:() => `<g transform="scale(.92)">${glass(false)}</g>` },
  wet:   { bg:'#dfe9f5', art:() => `<g transform="translate(0 -38) scale(.5)">${ART.cloud('#c9d6ee')}</g>` + [[-22, -16], [-4, -22], [16, -14], [26, -26], [-30, -2]].map(([x, y]) => drop(x, y)).join('')
      + `<ellipse cx="0" cy="42" rx="34" ry="5" fill="#9fd2f7" ${K(1.8)}/><g transform="translate(0 6) scale(.82)">${dog(true)}</g>` + drop(-14, 10, .8) + drop(18, 2, .8) },
  dry:   { bg:'#fff6dc', art:() => `<g transform="translate(34 -34) scale(.3)">${ART.sun()}</g><g transform="translate(-4 6) scale(.82)">${dog(false)}</g>` },
  fast:  { bg:'#f1fbe9', art:() => `<g transform="translate(6 2) scale(.92)">${rabbit()}</g>` },
  slow:  { bg:'#f1fbe9', art:() => `<g transform="translate(4 4) scale(.92)">${turtle()}</g>` },
  awake: { bg:'#fff4cf', art:() => bearAs('p-wave f-happy', -40, -50, 80) },
  asleep:{ bg:'#d9e0f7', art:() => bearAs('p-sleep f-sleep h-pillow h-blanket', -40, -50, 80) + zzz(26, -38) },
};

/* ---------- Yapboz parçaları ----------
   Parça W×H; A (sol) parçanın sağ kenarında çıkıntı, B (sağ) parçanın sol kenarında aynı biçimde girinti.
   Dört biçim: yuvarlak, kare, üçgen, çift. Turda hedef çift ve şaşırtıcılar farklı biçim alır; biçim de ipucudur. */
const SHAPES = ['round', 'square', 'tri', 'double'];
function tab(x, cy, shape, down) {
  const s = down ? 1 : -1, y = d => f1(cy + s * d);
  const A = (r, lg, sw, px, py) => `A${r} ${r} 0 ${lg} ${down ? sw : 1 - sw} ${px} ${py}`;
  if (shape === 'round') return `L${x} ${y(-9)}L${x + 4} ${y(-9)}${A(15, 1, 1, x + 4, y(9))}L${x} ${y(9)}`;
  if (shape === 'square') return `L${x} ${y(-12)}L${x + 20} ${y(-12)}Q${x + 26} ${y(-12)} ${x + 26} ${y(-6)}L${x + 26} ${y(6)}Q${x + 26} ${y(12)} ${x + 20} ${y(12)}L${x} ${y(12)}`;
  if (shape === 'tri') return `L${x} ${y(-16)}L${x + 24} ${y(-2)}Q${x + 28} ${y(0)} ${x + 24} ${y(2)}L${x} ${y(16)}`;
  return `L${x} ${y(-26)}${A(11, 0, 1, x, y(-4))}L${x} ${y(4)}${A(11, 0, 1, x, y(26))}`;
}
const R = 12;
function pieceA(W, H, shape) { return `M${R} 0H${W}${tab(W, H / 2, shape, true)}L${W} ${H}H${R}Q0 ${H} 0 ${H - R}V${R}Q0 0 ${R} 0Z`; }
function pieceB(W, H, shape) { return `M0 0H${W - R}Q${W} 0 ${W} ${R}V${H - R}Q${W} ${H} ${W - R} ${H}H0${tab(0, H / 2, shape, false)}L0 0Z`; }
let UID = 0;
/* Kartın içi (zemin, resim, yazı): x0..x0+W kare alanında. */
function face(word, W, H, x0 = 0) {
  const p = PIC[word], s = W / 120;
  return `<rect x="${x0}" y="0" width="${W}" height="${H}" fill="${p.bg}"/>`
    + `<g transform="translate(${f1(x0 + W / 2)} ${f1(H * .45)}) scale(${f1(s * .92)})">${p.art()}</g>`
    + `<g class="zlbl"><rect x="${f1(x0 + W / 2 - 34 * s)}" y="${f1(H - 25 * s)}" width="${f1(68 * s)}" height="${f1(20 * s)}" rx="${f1(10 * s)}" fill="rgba(255,255,255,.86)"/>`
    + `<text x="${f1(x0 + W / 2)}" y="${f1(H - 10 * s)}" text-anchor="middle" font-size="${f1(15 * s)}" fill="${INK}">${word}</text></g>`;
}
/* Yapboz parçası (A ya da B), kendi sol üst köşesinde (0,0). */
function piece(word, side, shape, W = 120, H = 120) {
  const id = 'zp' + (++UID), d = side === 'A' ? pieceA(W, H, shape) : pieceB(W, H, shape);
  const extra = side === 'A' ? 32 : 0;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fff" transform="translate(0 4)" opacity=".25" style="fill:${INK}"/>`
    + `<g clip-path="url(#${id})"><rect x="-2" y="-2" width="${W + extra + 4}" height="${H + 4}" fill="${PIC[word].bg}"/>${face(word, W, H)}</g>`
    + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
}
/* Kart (eşleştirme ve hafıza): yuvarlak köşeli dikdörtgen, içi resim. */
function card(word, W = 120, H = 130) {
  const id = 'zc' + (++UID);
  return `<clipPath id="${id}"><rect width="${W}" height="${H}" rx="16"/></clipPath><rect y="5" width="${W}" height="${H}" rx="16" fill="${INK}" opacity=".18"/>`
    + `<g clip-path="url(#${id})">${face(word, W, H)}</g><rect width="${W}" height="${H}" rx="16" fill="none" stroke="${INK}" stroke-width="3"/>`;
}
function cardBack(W = 120, H = 130) {
  let dots = '';
  for (let y = 18; y < H; y += 26) for (let x = 18 + (y / 26 % 2) * 13; x < W; x += 26) dots += `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".35"/>`;
  return `<rect y="5" width="${W}" height="${H}" rx="16" fill="${INK}" opacity=".18"/><rect width="${W}" height="${H}" rx="16" fill="url(#zBack)"/>${dots}`
    + star(W / 2, H / 2, 24, '#ffd23c') + `<rect width="${W}" height="${H}" rx="16" fill="none" stroke="${INK}" stroke-width="3"/>`;
}
/* İki parça birleşik (çıkartma ve ana sayfa): viewBox -4 -4 248 132. */
function pairSVG(a, b, cls = 'mini', shape = 'round') {
  return `<svg class="${cls}" viewBox="-4 -4 248 134" aria-hidden="true">${piece(a, 'A', shape)}<g transform="translate(120 0)">${piece(b, 'B', shape)}</g></svg>`;
}
const picSVG = (word, cls = 'mini') => `<svg class="${cls}" viewBox="-62 -56 124 112" aria-hidden="true">${PIC[word].art()}</svg>`;

function ensureDefs() {
  if (typeof document === 'undefined' || document.getElementById('zit-defs')) return;
  const d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  d.id = 'zit-defs'; d.setAttribute('width', '0'); d.setAttribute('height', '0'); d.setAttribute('aria-hidden', 'true'); d.style.position = 'absolute';
  d.innerHTML = `<defs>${ZDEFS}</defs>`;
  document.body.prepend(d);
}

root.ZCIZ = { PIC, SHAPES, pieceA, pieceB, piece, card, cardBack, pairSVG, picSVG, face, elephant, mouse, cat, catHead, catBody, catPaws, catTail, dog, rabbit, turtle, flower, house, moon, glass, lampAs, doorAs, bearAs, zzz, drop, star, grass, tube, noString, ensureDefs };
})(typeof window !== 'undefined' ? window : globalThis);
