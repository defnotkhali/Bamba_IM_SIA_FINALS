// Makes a user the owner of movies (sets "createdBy" to that user's Firebase uid).
//
//   npm run set-owner -- you@example.com --all        every movie
//   npm run set-owner -- you@example.com --unowned     only movies that have no owner yet
//   npm run set-owner -- you@example.com 3 5 12        only movies 3, 5 and 12
//
// The user must already exist in Firebase Authentication (Users tab).
const db = require('./configuration/firebaseConfig');
const auth = require('./configuration/firebaseAuth');

(async () => {
  const [email, ...rest] = process.argv.slice(2);
  if (!email || !email.includes('@') || rest.length === 0) {
    console.log('Usage: npm run set-owner -- <email> --all | --unowned | <movieId> [movieId ...]');
    process.exit(1);
  }

  const user = await auth.getUserByEmail(email).catch(() => null);
  if (!user) {
    console.log(`No Firebase user with the email ${email}. Add it in Firebase > Authentication > Users first.`);
    process.exit(1);
  }

  const snap = await db.collection('movies').get();
  let docs = snap.docs;
  if (rest.includes('--all')) {
    // every movie
  } else if (rest.includes('--unowned')) {
    docs = docs.filter((d) => !d.data().createdBy && !d.data().userId);
  } else {
    const ids = new Set(rest.map(String));
    docs = docs.filter((d) => ids.has(d.id));
    const missing = [...ids].filter((id) => !docs.some((d) => d.id === id));
    if (missing.length) console.log(`Movie(s) not found: ${missing.join(', ')}`);
  }

  if (docs.length === 0) {
    console.log('No movies to update.');
    process.exit(0);
  }

  const batch = db.batch();
  // createdBy is used by the API, userId / userEmail by the website
  docs.forEach((d) => batch.update(d.ref, { createdBy: user.uid, userId: user.uid, userEmail: user.email || email }));
  await batch.commit();
  console.log(`Done: ${docs.length} movie(s) now belong to ${email}.`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
