// Online profiles: Google sign-in and storage on Firebase. Empty values in FIREBASE switch it off.
// These values only name the project. They are not secrets: firestore.rules decides who may read or write what.
const FIREBASE = { apiKey: 'AIzaSyACIiJRbPdLwihWWrI6402NLvfCU_ewDCA', authDomain: 'gate-ece-studio.firebaseapp.com', projectId: 'gate-ece-studio', appId: '1:572652669358:web:cdde883850981b1739a03f' };

const Cloud = (() => {
  const V = '13.5.1', from = n => import(`https://www.gstatic.com/firebasejs/${V}/firebase-${n}.js`);
  const C = { on: !!FIREBASE.apiKey && !window.claude, user: null, onuser: null };
  let A, F, auth, db, up = null, last = '';
  const ref = (c, id) => F.doc(db, c, id || C.user.uid), who = u => u && { uid: u.uid, name: u.displayName || '' };
  // Loads the two Firebase files once, only for people who use a profile
  C.start = () => up || (up = (async () => {
    const [app, a, f] = await Promise.all([from('app'), from('auth'), from('firestore-lite')]); A = a; F = f;
    const x = app.initializeApp(FIREBASE); auth = A.getAuth(x); db = F.getFirestore(x); await auth.authStateReady(); C.user = who(auth.currentUser);
    A.onAuthStateChanged(auth, u => { const was = C.user?.uid; C.user = who(u); if (was !== C.user?.uid) C.onuser?.(C.user); });
  })().catch(e => { up = null; throw e; }));
  C.signIn = async () => { const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); await A.signInWithPopup(auth, p); };
  C.signOut = () => A.signOut(auth);
  const read = d => { try { return d.exists() ? JSON.parse(d.data().json) || {} : {}; } catch { return {}; } };
  C.load = async () => read(await F.getDoc(ref('users')));
  // Joins this device's progress with the saved one, newest entry first, and stores the result. Two devices can save at once without losing anything.
  C.save = map => F.runTransaction(db, async t => {
    const r = ref('users'), all = read(await t.get(r)); for (const k in map) if (!all[k] || map[k].t >= all[k].t) all[k] = map[k];
    t.set(r, { json: JSON.stringify(all), t: F.serverTimestamp() }); return all;
  });
  // The public row: a chosen name, a picture number and scores
  C.post = async row => { const s = C.user.uid + JSON.stringify(row); if (s === last) return; if (row) await F.setDoc(ref('board'), { ...row, t: F.serverTimestamp() }); else await F.deleteDoc(ref('board')); last = s; };
  C.top = async path => { const q = await F.getDocs(F.query(F.collection(db, 'board'), F.orderBy(new F.FieldPath(...path), 'desc'), F.limit(50))); return q.docs.map(d => ({ id: d.id, ...d.data() })); };
  C.erase = async () => {
    await F.deleteDoc(ref('board')); await F.deleteDoc(ref('users')); last = '';
    try { await A.deleteUser(auth.currentUser); } catch (e) { if (e.code !== 'auth/requires-recent-login') throw e; await A.reauthenticateWithPopup(auth.currentUser, new A.GoogleAuthProvider()); await A.deleteUser(auth.currentUser); }
  };
  return C;
})();
