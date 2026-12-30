// Profile pictures and the leaderboard podium, in 3D. Every person picks one of twelve models; it stands on the podium when they reach the top three.
const AV = [['digital', 'Microchip'], ['control', 'Gyroscope'], ['aptitude', 'Puzzle cube'], ['devices', 'Crystal'], ['comm', 'Radio tower'], ['emt', 'Light wave'], ['signals', 'Signal field'], ['analog', 'Op-amp'], ['maths', 'Surface'], ['led', 'LED'], ['cap', 'Capacitor'], ['res', 'Resistor']];

const PART = {
  led() { const g = new THREE.Group(), c = 0xff3a22, b = new THREE.Mesh(LEDBODY(), mat(c, { transparent: true, opacity: .93, roughness: .1, emissive: lin(c), emissiveIntensity: .75, toneMapped: false })), l = new THREE.Mesh(LEDLEGS(), steel({ roughness: .3 })), h = glow(c, 4.2, .5); b.material.color.multiplyScalar(.3); b.castShadow = l.castShadow = true; g.add(l, b, h); g.scale.setScalar(2.5); h.position.y = .8; g.position.y = .7; const o = new THREE.Group(); o.add(g); return { g: o, tick: t => { h.material.opacity = .42 + .12 * Math.sin(t * 1.6); } }; },
  cap() {
    const g = new THREE.Group(), s = tex(1024, 512, (c, w, h) => { c.fillStyle = '#14233f'; c.fillRect(0, 0, w, h); c.fillStyle = '#c4c8cc'; c.fillRect(0, 0, 170, h); c.fillStyle = '#14233f'; for (let i = 0; i < 4; i++) c.fillRect(55, 60 + i * 120, 60, 16); c.fillStyle = '#dfe3e6'; c.font = '700 92px Arial'; for (const x of [300, 700]) { c.fillText('470µF', x, 240); c.fillText('25V', x + 60, 350); } }), m = mat(0xd6dadd, { metalness: .85, roughness: .26 }), x = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 3.3, 64), [mat(0xffffff, { map: s, roughness: .26 }), m, m]);
    x.castShadow = x.receiveShadow = true; g.add(at(x, 0, 2.35, 0), at(cyl(1.3, 1.3, .16, epoxy()), 0, .7, 0), rod(V3(-.5, 0, 0), V3(-.5, .7, 0), .07, steel()), rod(V3(.5, 0, 0), V3(.5, .7, 0), .07, steel())); for (const a of [0, Math.PI / 2]) { const l = box(1.7, .02, .05, epoxy()); l.rotation.y = a + .4; g.add(at(l, 0, 4.01, 0)); } return { g, tick: t => { g.rotation.y = 2.2 + t * .25; } };
  },
  res() { const g = new THREE.Group(), b = resistor(['#7a3b12', '#111111', '#c8281e', '#c9a227'], .95, 3.5); g.add(at(b, 0, 2.3, 0)); for (const s of [-1, 1]) g.add(rod(V3(s * 1.7, 2.3, 0), V3(s * 2.35, 2.3, 0), .08, steel()), rod(V3(s * 2.35, 2.34, 0), V3(s * 2.35, 0, 0), .08, steel())); return { g, tick() { } }; },
};
const model = i => { const k = (AV[i] || AV[0])[0]; return (PART[k] || ICON[k])(); };

const MEDAL = [{ c: 0xf2b53a, t: 0xa87414, a: '#ffe7a6', b: '#c98a1c' }, { c: 0xd9dee3, t: 0x7d858c, a: '#ffffff', b: '#a7afb6' }, { c: 0xc97a45, t: 0x8a4a22, a: '#f3b98d', b: '#92502a' }];
// An engraved metal plate: place, name and points
function plaque(k, w, h, r) {
  const M = MEDAL[k], t = tex(1024, Math.round(1024 * h / w), (c, W, H) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, M.a); g.addColorStop(.5, M.b); g.addColorStop(1, M.a); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},${Math.random() * .05})`; c.fillRect(0, Math.random() * H, W, 1 + Math.random() * 2); }
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.strokeRect(26, 26, W - 52, H - 52); c.textAlign = 'center';
    const put = (s, y, z, wt) => { let q = z; do { c.font = `${wt} ${q}px "Familjen Grotesk",Arial`; q -= 4; } while (c.measureText(s).width > W - 130 && q > 40); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillText(s, W / 2, y + 4); c.fillStyle = '#17120a'; c.fillText(s, W / 2, y); };
    put(r ? r.name : 'Open place', H * .46, 170, 700); put(r ? `${r.n.toLocaleString('en-IN')} ${r.u}` : 'It could be you', H * .8, 118, 600);
  });
  const m = box(w, h, .07, [0, 0, 0, 0, 1, 0].map(f => f ? mat(0xffffff, { map: t, metalness: .55, roughness: .34 }) : mat(M.c, { metalness: 1, roughness: .3 }))); return m;
}
const numeral = (k, s) => { const M = MEDAL[k], g = new THREE.Group(), d = cyl(s, s, .16, mat(M.c, { metalness: 1, roughness: .2 }), 64), f = new THREE.Mesh(new THREE.CircleGeometry(s * .84, 48), mat(0xffffff, { metalness: .4, roughness: .35, map: tex(256, 256, (c, w) => { c.fillStyle = M.b; c.fillRect(0, 0, w, w); c.fillStyle = '#17120a'; c.textAlign = 'center'; c.font = '700 190px "Familjen Grotesk",Arial'; c.fillText(k + 1, w / 2, 195); }) })); d.rotation.x = Math.PI / 2; f.position.z = .09; g.add(d, f); return g; };

// rows: up to three { name, av, n, u }
function podiumScene(rows) {
  const sc = freshScene(13, [40, 90]); desk(sc, 0, 20); const T = [], H = [3.5, 2.8, 2.35], X = [0, -4.5, 4.5];
  for (let k = 0; k < 3; k++) {
    const r = rows[k], b = plate(4.3, 3.6, H[k], .32, epoxy({ roughness: .36, envMapIntensity: 1.2 }), epoxy({ roughness: .36 })); sc.add(at(b, X[k], 0, k ? .25 : 0));
    const top = plate(4.36, 3.66, .1, .34, mat(MEDAL[k].t, { metalness: .9, roughness: .5, envMapIntensity: .7 }), mat(MEDAL[k].t, { metalness: .9, roughness: .5, envMapIntensity: .7 })), z = k ? .25 : 0; sc.add(at(top, X[k], H[k], z));
    const p = plaque(k, 3.7, 1.36, r); sc.add(at(p, X[k], H[k] - .95, z + 1.86)); sc.add(at(numeral(k, [.56, .4, .26][k]), X[k], [.92, .58, .36][k], z + 1.88));
    if (r) { const m = model(r.av), g = new THREE.Group(); g.add(m.g); g.scale.setScalar(k ? .58 : .7); sc.add(at(g, X[k], H[k] + .1, z)); T.push(m.tick); }
  }
  return { scene: sc, az: 0, pol: 1.3, target: V3(0, 3, 0), fit: [14.6, 8], sway: .16, dof: 4, tick: t => T.forEach(f => f(t)), labels: [] };
}
// One person's model on a stand
function badgeScene(i) { const sc = freshScene(8, [26, 60]), m = model(i); pedestal(sc, 4.1); sc.add(m.g); return { scene: sc, az: .4, pol: 1.16, target: V3(0, 2, 0), fit: [8.2, 6.4], sway: .35, dof: 8, tick: t => m.tick(t), labels: [] }; }
