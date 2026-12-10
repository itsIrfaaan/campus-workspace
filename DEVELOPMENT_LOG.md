# AI-assisted development log
**Task understanding:** Extend the Secure Login Portal and Notes app into a campus workspace (MP5: SPA; MP6: Auth and Firestore).

**AI assistance used:** Claude (Anthropic) generated the source code, security rules and README.

**Implementation decisions:** All Firebase calls are in `src/lib/firebase.js`; notes are sorted in the browser to avoid a composite index; unverified users are signed out; rules block changes to `userId` and `createdAt`.

**Testing performed by the AI:** Production build succeeded. In a browser at 375px, with an in-memory stand-in for Firebase: protected-route redirect, non-ac.bd rejection, note add/edit/delete, sign-out, no horizontal overflow. Real Firebase and the rules were NOT tested.

**My testing on the live site:** (fill in: registration, verification, login, refresh, CRUD, sign-out, second account cannot see notes)

**One error investigated and fixed:** (fill in a real one: symptom, cause, fix)

**Personal reflection:** (write in your own words)
