NUSRAT MOHIUDDIN — MOTION & INTERACTION UPDATE

This update is designed for the existing Next.js project. It does not add new npm dependencies; it continues using the Framer Motion package already used by the site.

WHAT CHANGED
- Cinematic route-entry transitions through app/template.tsx.
- Scroll reveal animations for major sections across the site.
- Animated page reading-progress line.
- Animated count-up metrics on the homepage.
- New homepage storytelling sections: mindset, stats, selected projects, milestones, interests and contact call-to-action.
- Project category filters with animated layout changes.
- Refined hero with rotating holographic rings, scanline, staggered entrance and animated scroll cue.
- Navbar entrance, scroll compression, active-link movement and animated command panel.
- Improved page metadata and social/page descriptions.
- Existing photos are reused only for their relevant projects. Personal photos and homepage slideshow backgrounds remain untouched.
- Reduced-motion preferences are respected.

NOT INCLUDED YET
- Homepage photo slideshow: intentionally postponed until the correct images are supplied.
- Countdown: no upcoming dated event has been selected, so no arbitrary countdown was added.
- Live ChatGPT-powered chatbot: this requires a secure server-side AI integration and API configuration. No fake/static bot is presented as real AI.

APPLY
1. Extract this ZIP into the existing project folder and merge/replace the app and public folders.
2. Run: npm run build
3. If the build succeeds: git add .
4. git commit -m "Add cinematic motion and interactive portfolio sections"
5. git push

The ZIP contains app/ and public/ source folders, not package.json or node_modules. Keep the existing project configuration and dependencies.
