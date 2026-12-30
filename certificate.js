// Shared by the belt games. The certificate unlocks when every skill in a belt has a medal.
// The name typed on it is never saved or sent anywhere.
const beltCert = (() => {
  const LOOK = {
    yellow: {belt: '#f5c518', edge: '#a87c00', word: '#7a5a00', title: '#3b2f05', sky: ['#f5c518', '#ffe58f'], hills: ['#efb72a', '#dc9b10', '#b57c05'], sun: '#fffdf0'},
    green: {belt: '#3f9a5b', edge: '#1d5a33', word: '#1f6b3b', sky: ['#173f37', '#49846a'], hills: ['#75a17b', '#397663', '#254e40']},
    black: {belt: '#24262d', edge: '#000000', word: '#17181c', sky: ['#17181c', '#4a4f60'], hills: ['#7b8196', '#4d5265', '#2b2e39']}
  }[BELT.id];
  const COIN = ['', ['#cd8b4f', '#8a5325'], ['#c3ccd4', '#737f8a'], ['#f3c33c', '#a87c00']];
  const doneKey = 'belts.' + BELT.id + '.finished';
  const el = id => document.getElementById(id);
  const best = () => skills.map((_, i) => skillProgress(i).best);
  const earned = () => best().every(m => m > 0);
  const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');

  function finishedOn() {
    let d = null;
    try { d = localStorage.getItem(doneKey); if (!d) { d = String(Date.now()); localStorage.setItem(doneKey, d); } } catch {}
    return new Date(Number(d) || Date.now()).toLocaleDateString('en-AU', {day: 'numeric', month: 'long', year: 'numeric'});
  }

  function art() {
    const w = 1120, medals = best(), step = 1000 / skills.length, top = Math.min(...medals);
    const star = (x, y, r) => 'M' + Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }).join('L') + 'Z';
    const coins = skills.map(([name], i) => {
      const x = 60 + step * (i + .5), [c, d] = COIN[medals[i]], words = name.split(' '), cut = name.length > 13 ? Math.ceil(words.length / 2) : words.length;
      const lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].filter(Boolean);
      return `<circle cx="${x}" cy="585" r="25" fill="${c}" stroke="${d}" stroke-width="4"/><path d="${star(x, 586, 13)}" fill="#fff"/>` +
        lines.map((t, k) => `<text x="${x}" y="${633 + k * 19}" font-size="16" font-weight="600" fill="#33443c">${esc(t)}</text>`).join('');
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 790" role="img" aria-label="${BELT.name} certificate of completion" font-family="'Trebuchet MS','Segoe UI',system-ui,sans-serif" text-anchor="middle">
      <defs><linearGradient id="csky" x2="1"><stop stop-color="${LOOK.sky[0]}"/><stop offset="1" stop-color="${LOOK.sky[1]}"/></linearGradient><clipPath id="cframe"><rect x="22" y="22" width="1076" height="746" rx="26"/></clipPath></defs>
      <rect width="${w}" height="790" fill="#fff"/>
      <g clip-path="url(#cframe)">
        <rect width="${w}" height="196" fill="url(#csky)"/><circle cx="925" cy="82" r="34" fill="${LOOK.sun || '#f8cc79'}"/>
        <path d="M560 196L690 96L752 146L840 74L930 150L1010 104L1120 168V196Z" fill="${LOOK.hills[0]}"/>
        <path d="M430 196L610 150L720 172L900 120L1120 176V196Z" fill="${LOOK.hills[1]}"/>
        <path d="M0 196L260 184L620 190L1120 172V196Z" fill="${LOOK.hills[2]}"/>
        <rect x="0" y="372" width="${w}" height="50" fill="${LOOK.belt}"/><path d="M0 381H${w}M0 413H${w}" stroke="${LOOK.edge}" stroke-width="2.5" stroke-dasharray="9 7" opacity=".7"/>
        <path d="M548 402L462 486L502 512L572 424Z" fill="${LOOK.belt}" stroke="${LOOK.edge}" stroke-width="3"/><path d="M572 402L658 486L618 512L548 424Z" fill="${LOOK.belt}" stroke="${LOOK.edge}" stroke-width="3"/>
        <rect x="522" y="362" width="76" height="70" rx="16" fill="${LOOK.belt}" stroke="${LOOK.edge}" stroke-width="3.5"/><path d="M536 416L584 378" stroke="${LOOK.edge}" stroke-width="3" opacity=".7"/>
      </g>
      <rect x="22" y="22" width="1076" height="746" rx="26" fill="none" stroke="${LOOK.belt}" stroke-width="16"/><rect x="33" y="33" width="1054" height="724" rx="18" fill="none" stroke="${LOOK.edge}" stroke-width="2"/>
      <text x="70" y="98" text-anchor="start" font-size="50" font-weight="700" fill="${LOOK.title || '#fff'}">Certificate</text><text x="72" y="142" text-anchor="start" font-size="28" fill="${LOOK.title || '#fff'}">of completion</text>
      <text x="560" y="246" font-size="22" fill="#4a5a52">Well done</text>
      <text id="certwho" x="560" y="316" font-size="60" font-weight="700" fill="#1d2f27"></text><path d="M250 340H870" stroke="#b9c5bd" stroke-width="2"/>
      <text x="250" y="478" font-size="22" fill="#4a5a52">You finished the</text><text x="250" y="516" font-size="38" font-weight="700" fill="${LOOK.word}">${BELT.name}</text>
      <text x="870" y="478" font-size="22" fill="#4a5a52">with a medal in all ${skills.length} skills</text><text x="870" y="516" font-size="38" font-weight="700" fill="${LOOK.word}">${top === 3 ? 'All gold!' : top === 2 ? 'Silver or better!' : 'Every skill!'}</text>
      ${coins}
      <text x="230" y="712" font-size="21" font-weight="600" fill="#1d2f27">${finishedOn()}</text><path d="M110 722H350M770 722H1010" stroke="#8fa096" stroke-width="2"/>
      <text x="230" y="743" font-size="16" fill="#4a5a52">Date</text><text x="890" y="743" font-size="16" fill="#4a5a52">Signed</text>
    </svg>`;
  }

  function writeName() {
    const who = el('certwho'), name = el('certname').value.trim().replace(/\s+/g, ' ');
    if (!who) return;
    who.textContent = name; who.setAttribute('font-size', 60);
    const wide = who.getComputedTextLength ? who.getComputedTextLength() : 0;
    if (wide > 600) who.setAttribute('font-size', Math.floor(60 * 600 / wide));
  }

  function open() {
    ['home', 'skill', 'train', 'game'].forEach(id => { if (el(id)) el(id).hidden = true; });
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    el('cert').hidden = false; el('certart').innerHTML = art(); writeName(); el('certmsg').textContent = '';
    window.scrollTo(0, 0);
    if (typeof fx !== 'undefined' && fx.certificate) fx.certificate();
  }

  function savePicture() {
    const svg = el('certart').querySelector('svg').cloneNode(true); svg.setAttribute('width', 2240); svg.setAttribute('height', 1580);
    const img = new Image(), fail = () => { el('certmsg').textContent = 'The picture didn’t save. Try the print button instead.'; };
    img.onerror = fail;
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 2240; c.height = 1580; c.getContext('2d').drawImage(img, 0, 0, 2240, 1580);
      c.toBlob(b => {
        if (!b) return fail();
        const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = BELT.name + ' certificate.png'; document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000); el('certmsg').textContent = 'Saved! Look in your downloads or photos.';
      }, 'image/png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }

  // Shown on the belt's home screen, under the medals.
  function card() {
    if (!el('cert')) build();
    const box = el('certcard'), got = best().filter(Boolean).length, all = skills.length; box.replaceChildren();
    const t = document.createElement('div'); t.innerHTML = '<b>🎓 Certificate of completion</b><small></small>';
    t.querySelector('small').textContent = earned() ? 'You did it! A medal in all ' + all + ' skills.' : 'Win a medal in every skill to unlock it. ' + got + ' of ' + all + ' so far.';
    box.append(t); box.className = 'certcard' + (earned() ? ' ready' : '');
    if (earned()) { const b = document.createElement('button'); b.type = 'button'; b.className = 'primary'; b.textContent = 'See my certificate'; b.onclick = open; box.append(b); }
    else { const m = document.createElement('div'); m.className = 'meter'; m.innerHTML = '<i style="width:' + got / all * 100 + '%"></i>'; box.append(m); }
    el('freshstart').replaceChildren(ask());
  }
  function ask() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'back'; b.textContent = 'Start fresh for a new player';
    b.onclick = () => {
      const row = document.createElement('div'); row.className = 'row'; row.innerHTML = '<span>Clear every ' + BELT.name + ' medal on this device?</span>';
      const yes = document.createElement('button'), no = document.createElement('button'); yes.type = no.type = 'button'; yes.textContent = 'Yes, clear them'; no.textContent = 'Keep them'; no.className = 'primary';
      yes.onclick = () => { try { Object.keys(localStorage).filter(k => k.startsWith('belts.' + BELT.id + '.')).forEach(k => localStorage.removeItem(k)); } catch {} location.reload(); };
      no.onclick = () => el('freshstart').replaceChildren(ask());
      row.append(no, yes); el('freshstart').replaceChildren(row);
    };
    return b;
  }
  // Shown at the end of a round, once the last skill is done.
  function finish(actions) {
    if (!earned()) return;
    const p = document.createElement('p'); p.className = 'note'; p.textContent = '🎓 You have a medal in every skill. The ' + BELT.name + ' is complete!'; el('task').append(p);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'primary'; b.textContent = 'Get my certificate'; b.onclick = open; actions.prepend(b);
  }

  function build() {
    const css = document.createElement('style');
    css.textContent = `.certcard{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;background:#fff;border:1px solid #d9e1d5;border-radius:16px;padding:15px;margin:10px 0}.certcard>div:first-child{flex:1 1 240px}.certcard b,.certcard small{display:block}.certcard small{font-size:14px;color:#51675c}.certcard .meter{flex:1 1 160px;margin:0}.certcard.ready{border:3px solid ${LOOK.belt};background:#fffdf4}
      #certart svg{display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 3px 18px #0002}.certtools{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:0 0 16px}.certtools label{flex:1 1 230px;font-weight:700}.certtools input{display:block;width:100%;margin-top:4px;font-size:20px}#freshstart .row{margin:0}
      @media print{@page{size:A4 landscape;margin:8mm}body{background:#fff}body>:not(main),main>:not(#cert),#cert>:not(#certart){display:none!important}main{max-width:none;padding:0;margin:0}#certart svg{box-shadow:none;width:100%;max-height:190mm}}`;
    document.head.append(css);
    const s = document.createElement('section'); s.id = 'cert'; s.hidden = true;
    s.innerHTML = '<div class="game-controls"><button type="button" class="back" id="certback">← Back to my belt</button></div><div class="certtools"><label>Name on the certificate<input id="certname" maxlength="40" autocomplete="off" placeholder="Type your name"></label><button type="button" class="primary" id="certprint">Print</button><button type="button" id="certsave">Save as a picture</button></div><p class="source">Your name isn’t saved. It is only used on this certificate.</p><p role="status" id="certmsg"></p><div id="certart"></div>';
    document.querySelector('main').append(s);
    el('certname').oninput = writeName; el('certprint').onclick = () => window.print(); el('certsave').onclick = savePicture;
    el('certback').onclick = () => { s.hidden = true; el('certname').value = ''; home(); };
  }
  return {card, finish, open, earned};
})();
