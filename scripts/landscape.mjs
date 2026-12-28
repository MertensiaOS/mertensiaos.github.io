// Draw both colorways from the same geometry. Seeded variation keeps the
// ridgelines, trees and reflections in place when the reader switches theme.
export function landscape(night) {
  let seed = 137;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const color = (light, dark) => night ? dark : light;
  const use = (id, x, y, scale = 1, rotation = 0) =>
    `<use href="#${id}" transform="translate(${Math.round(x)} ${Math.round(y)}) rotate(${rotation}) scale(${scale.toFixed(2)})"/>`;
  const gradient = (id, stops, direction = 'x2="0" y2="1"') =>
    `<linearGradient id="${id}" ${direction}>${stops.map((fill, i) =>
      `<stop offset="${i / (stops.length - 1)}" stop-color="${fill}"/>`).join('')}</linearGradient>`;

  // Subdivide the slopes to break up the silhouettes with outcrops.
  function slope(x, y, end, height, roughness) {
    if (end - x < 4) return ` ${end},${height}`;
    const mid = Math.round((x + end) / 2);
    const ridge = Math.round((y + height) / 2 + (random() - .5) * roughness);
    return slope(x, y, mid, ridge, roughness * .63) + slope(mid, ridge, end, height, roughness * .63);
  }

  function mountain(fill, points, roughness) {
    const edge = points.slice(1).map(([x, y], i) =>
      slope(...points[i], x, y, roughness)).join('');
    return `<path fill="${fill}" d="M${points[0]}${edge} V451 H${points[0][0]}Z"/>`;
  }

  function forest(fill, points, size) {
    const trees = points.slice(1).map(([end, top], i) => {
      const [x, y] = points[i];
      return repeat(Math.ceil((end - x) / (size * .17)), j => {
        const dx = j * size * .17;
        return use('pine', x + dx, y + (top - y) * dx / (end - x) + 4, size * (.23 + random()) / 100);
      });
    });
    return `<g fill="${fill}"><path d="M${points.join(' ')} V452 H${points[0][0]}Z"/>${trees.join('')}</g>`;
  }

  const sky = color('#f7f2ff', '#17132e');
  const light = color('#fffbe2', '#fffaff');
  const ink = color('#29204f', '#100d2a');
  const stars = repeat(115, () =>
    `<circle cx="${Math.floor(1500 * random())}" cy="${Math.floor(280 * random())}" r="${(.3 + random()).toFixed(1)}"/>`);
  const ripples = repeat(240, () => {
    const x = Math.round(530 + random() * 960);
    const y = Math.round(454 + random() * 164);
    const length = Math.round(6 + random() * 80);
    return `M${x} ${y}l${length} -1 -${length / 2} 2Z`;
  });
  const glitter = repeat(72, () => {
    const y = Math.round(random() * 144);
    const x = Math.round(1030 + (random() - .5) * (y + 30));
    return `M${x} ${453 + y}l${Math.round(random() * 45)} 1 -31 1Z`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 620">
  <defs>
    ${gradient('sky', night ? ['#191641','#544389','#b582bb'] : ['#d8ceff','#ffdfed','#ffdfb6'])}
    ${gradient('lake', night ? ['#9785db','#463a87','#211c59'] : ['#ffe3db','#c5acf0','#9784d6'])}
    ${gradient('peak', night ? ['#6255a3','#393973'] : ['#b39be1','#ebc2df'])}
    ${gradient('hill', night ? ['#373075','#67569b'] : ['#8873cc','#c2a5e0'])}
    ${gradient('petal', night ? ['#6849c6','#cac0ff'] : ['#6344cc','#c6b3ff'])}
    ${gradient('leaf', [color('#7161b7','#544ba3'),ink])}
    <linearGradient id="mist">
      <stop stop-color="${sky}" offset=".32"/><stop stop-color="${sky}" stop-opacity=".94" offset=".39"/>
      <stop stop-color="${sky}" stop-opacity=".6" offset=".47"/><stop stop-color="${sky}" stop-opacity="0" offset=".62"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop stop-color="${color('#fff5c9','#c9c1ff')}"/><stop offset="1" stop-color="${color('#ffbf9d','#ae94fa')}" stop-opacity="0"/>
    </radialGradient>
    <path id="pine" d="M0 -100L3 -81 1 -82 6 -71 3 -72 9 -59 5 -61 12 -48 6 -50 15 -35 8 -38 17 -23 11 -25 20 -10 2 -15 2 0H-2V-14L-20 -9 -11 -27 -18 -24 -9 -41 -15 -37 -7 -54 -11 -50 -4 -65 -8 -63 -2 -77 -5 -75Z"/>
    <path id="bird" d="M-18 -7Q-7 -9 0 -2Q8 -11 19 -9Q6 -6 2 1L-2 2Q-7 -5 -18 -7Z"/>
    <g id="bell">
      <path fill="url(#petal)" d="M0 0C-14 0 -7 24 -24 31Q-22 39 -12 38Q-8 46 0 42Q8 46 13 38Q23 39 24 31C9 25 14 1 0 0"/>
      <path fill="#e3ccff" opacity=".7" d="M-2 3Q-4 29 -17 34Q-10 33 -7 38Q-3 31 -2 3M3 2Q6 29 16 34L21 32Q10 28 3 2"/>
      <path fill="#503ca1" d="M-20 33Q0 41 20 33Q14 38 9 36Q0 44 -10 36Q-16 37 -20 33"/>
      <path fill="#fee4be" d="M-3 38l1 10 2 -1 -2 -9M2 38l1 7 2 -1 -2 -6"/>
      <path fill="#443575" d="M-10 10Q-9 -3 0 0Q9 -2 12 10L3 4 0 10 -3 4Z"/>
    </g>
    <g id="bloom">
      <path stroke="${ink}" fill="none" stroke-width="3" d="M0 0Q-1 -120 -61 -123Q-81 -124 -84 -108M-33 -112Q-58 -110 -52 -86M-17 -88Q-30 -88 -30 -67"/>
      <path fill="url(#leaf)" d="M-2 -13Q-15 -86 -66 -68Q-49 -65 -38 -41Q-30 -21 -2 -13M-7 -38Q-3 -103 41 -115Q27 -105 24 -82Q21 -56 -7 -38"/>
      ${use('bell',-84,-110,1,30)}${use('bell',-52,-88,.84,12)}${use('bell',-30,-68,.66,-8)}
    </g>
    <path id="grass" d="M0 0Q-6 -23 -38 -40Q-11 -38 -4 -22Q-24 -55 -14 -68Q-13 -46 1 -29Q4 -56 26 -62Q11 -37 10 -20Q30 -39 43 -30Q26 -27 21 0Z"/>
  </defs>

  <rect width="1500" height="455" fill="url(#sky)"/>
  <ellipse cx="1040" cy="238" rx="446" ry="320" fill="url(#glow)" opacity="${night ? .5 : 1}"/>
  <g fill="${light}" opacity=".8">${night ? stars : ''}</g>
  <circle cx="1040" cy="214" r="56" fill="${light}"/>
  <path fill="${light}" opacity="${night ? .09 : .47}" d="M630 174Q714 169 752 173Q782 165 817 170Q853 147 893 166L965 170Z M1070 121L1177 109Q1193 94 1221 101Q1242 86 1295 94L1381 105Z M759 234L926 221Q943 212 970 219L1028 225Z"/>
  <g fill="${color('#514278','#19173a')}">${use('bird',883,144,.89,10)}${use('bird',921,127,.58,-6)}${use('bird',855,171,.54,20)}</g>

  ${mountain(color('#d7b7e4','#7361a4'), [[384,390],[706,276],[750,298],[855,235],[922,278],[986,260],[1064,303],[1500,278]],27)}
  ${mountain('url(#peak)', [[660,396],[900,315],[993,288],[1031,299],[1147,217],[1170,224],[1231,164],[1254,172],[1314,94],[1366,148],[1385,140],[1455,211],[1500,185]],24)}
  <path fill="${color('#ffe4e4','#bcacf6')}" opacity=".85" d="M1314 94l-22 61 -16 7 -53 70 12 -35 -66 61 62 -94 23 8Z M1314 94l52 54 19 -8 43 45 -39 -25 -6 14 -25 -17 -4 10Z M1147 217l-15 35 -18 -2 -77 49Z"/>
  <path fill="${color('#907ccc','#393372')}" opacity=".67" d="M1314 94l16 94 12 8 38 72 -67 -57 -21 2 -68 61 35 -58 10 -5Z M1231 164l-42 81 -60 27 26 -27Z"/>
  ${mountain('url(#hill)', [[480,373],[648,316],[724,334],[818,302],[1023,365],[1257,286],[1360,271],[1500,177]],20)}
  ${forest(color('#9076c6','#4d4187'), [[437,353],[687,358],[766,345],[834,356],[1010,403],[1210,423],[1500,401]],14)}
  ${forest(color('#715aae','#332a67'), [[937,445],[1072,401],[1146,392],[1237,334],[1290,347],[1442,249],[1510,251]],23)}
  ${forest(color('#5b4896','#282357'), [[312,382],[706,398],[856,422],[919,451]],24)}
  <rect y="451" width="1500" height="169" fill="url(#lake)"/>
  <path fill="${ink}" opacity=".2" d="M300 451H925L882 458 894 460 785 468 821 470 715 485 736 487 600 522H300Z M1500 451H949L1070 463 1030 465 1160 475 1400 565H1500Z"/>
  <path fill="${light}" opacity=".38" d="${ripples}"/>
  <path fill="${light}" opacity=".89" d="${glitter}"/>
  <rect width="1500" height="620" fill="url(#mist)"/>
  <g fill="${color('#493984','#21194b')}">
    <path d="M1090 477Q1218 425 1300 401L1500 313V494L1312 486 1154 482Z"/>
    ${repeat(65, i => use('pine', 1116+i*6, 473-i*2.2, (.1 + i/85)*(.45+random())))}
  </g>
  <g fill="${ink}">
    ${use('pine',1440,483,2.65)}${use('pine',1378,498,1.9)}${use('pine',1492,449,2.94)}
    <path d="M810 620Q1060 589 1111 563T1322 510L1500 423V620Z M0 543Q126 601 385 620H0Z"/>
    ${repeat(38, i => use('grass',920+i*16,624-i*3.6, .3+random()*.94,i%2 ? 12 : -18))}
    ${repeat(16, i => use('grass',i*18,573+i*3.7,.25+random()*.54))}
  </g>
  ${use('bloom',77,613,.72,-12)}${use('bloom',154,628,.46,2)}
  ${use('bloom',1126,639,.67,-10)}${use('bloom',1259,616,1.06,-13)}
  ${use('bloom',1392,589,1.24,4)}${use('bloom',1496,546,1.55,-3)}
  ${use('bloom',1337,670,.94,5)}${use('bloom',1508,665,1.22,8)}
</svg>`;
}
