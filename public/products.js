const products = [
  {name:'Inter Miami Away Kit', sport:'Football', body:'#fff', trim:'#f5a9c6', accent:'#f9bcd2', style:'v'},
  {name:'Red Bull Racing F1 Polo', sport:'F1', body:'#111e3b', trim:'#ed2338', accent:'#e92639', style:'race'},
  {name:'FC Barcelona Home Kit', sport:'Football', body:'#1644aa', trim:'#102968', accent:'#a3143c', style:'barca'},
  {name:'Arsenal Away Kit', sport:'Football', body:'#101c30', trim:'#cda967', accent:'#ce3338', style:'away'},
  {name:'Mercedes-AMG F1 Polo', sport:'F1', body:'#fff', trim:'#101719', accent:'#00af9f', style:'polo'},
  {name:'Portugal Long-Sleeve Kit', sport:'Football', body:'#b00d28', trim:'#064835', accent:'#064835', style:'long'},
  {name:'Argentina Home Kit', sport:'Football', body:'#fff', trim:'#17202a', accent:'#81caf3', style:'arg'},
  {name:'Purple Basketball Jacket', sport:'Basketball', body:'#51258a', trim:'#15131a', accent:'#15131a', style:'zip'}
];

// Draw one sleeve and side panel, then reflect them across the centre seam.
function jersey({body,trim,accent,style},id) {
  const zip = style==='zip', long = zip || style==='long';
  const race = style==='race', polo = race || style==='polo';
  const stripe = style==='arg' || style==='barca';
  const collar = race ? '#0b152c' : trim;
  const arm = long ? 'Q42 30 36 62 L9 232 L46 238 L67 104' :
    'Q43 28 36 41 L7 100 L48 119 L63 93';
  const side = 'M112 6 L55 25 '+arm+' Q68 161 61 260 Q101 264 141 264';
  const half = `
    <path d="${side} V6Z" fill="${body}"/>
    ${stripe ? '<path d="M79 16L103 7V262L79 261Z M128 7H141V264H128Z" fill="'+accent+'"/>' : ''}
    ${race ? '<path fill="'+accent+'" d="M111 6L55 25Q44 27 37 39L20 74L46 45L110 17Z M63 93Q69 162 61 259L73 260L78 158Z"/>' : ''}
    ${['v','away','arg'].includes(style) ? `<path stroke="${trim}" stroke-width="3" d="M52 29L109 10 M55 34L109 16"/>` : ''}
    <path d="M55 26Q78 54 64 96L80 77L69 106L74 231L62 257Q68 167 63 93L48 119L43 116L60 82Q69 52 55 26" fill="#000" opacity=".075"/>
    <path d="M55 26Q76 56 63 94 M63 251L141 255" fill="none" stroke="#000" opacity=".15"/>
    ${long ? `<path fill="${trim}" d="M9 232L46 238L43 254L7 248Z"/>` :
    `<path stroke="${trim}" stroke-width="8" d="M9 96L50 115"/><path stroke="${accent}" stroke-width="3" d="M13 88L54 107"/>`}
    ${zip ? '<path stroke="#15131a" stroke-width="5" d="M78 212L93 169 M62 253L141 255"/>' : ''}
    <path d="${side}" stroke="#000" stroke-opacity=".16" fill="none"/>`;
  return `<svg class="jersey" viewBox="0 0 280 270" aria-hidden="true">
    <defs><g id="${id}">${half}</g></defs>
    <use href="#${id}"/><use href="#${id}" transform="translate(280) scale(-1 1)"/>
    <path fill="${collar}" d="M109 6Q140 12 171 6Q170 35 140 40Q110 35 109 6"/>
    <path fill="#000" opacity=".32" d="M116 9Q140 13 164 9Q140 51 116 9"/>
    <path fill="#fff" opacity=".8" d="M134 14h12v5h-12z"/>
    ${polo ? `<path fill="${collar}" d="M135 30h10v43h-10z M111 4L98 24L119 46L138 32Z M169 4L182 24L161 46L142 32Z"/>
      <path stroke="${accent}" stroke-width="3" fill="none" d="M100 23L119 43L135 32 M180 23L161 43L145 32"/>
      <circle cx="140" cy="45" r="2" fill="white"/><circle cx="140" cy="61" r="2" fill="white"/>` :
    zip ? '<path fill="#15131a" d="M110 0H170V23L142 33V264H138V33L110 23Z"/><path stroke="#bbb" stroke-width="3" d="M140 24v13"/>' :
    `<path fill="none" stroke="${trim}" stroke-width="8" d="M110 6 ${style==='v'?'Q114 25 140 40Q166 25 170 6':'C115 44 165 44 170 6'}"/>`}
  </svg>`;
}
