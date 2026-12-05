# Aurora homepage

The homepage remains a Next.js App Router page. No dependencies, route paths,
deployment configuration, or other pages were changed for this redesign.

## Files

- `app/page.tsx`: renders the new homepage.
- `components/aurora/AuroraPortfolio.tsx`: semantic section components and composition.
- `components/aurora/Aurora.module.css`: scoped Aurora colors, layouts, glass surfaces,
  system light/dark themes, responsive rules, and reduced-motion rules.
- `components/aurora/fonts.ts`: Sora and Manrope through Next.js font optimization.
- `components/aurora/content.ts`: adapts existing content and links; adds the two
  reference projects without inventing live URLs.
- `components/aurora/NetworkCanvas.tsx`: decorative request network, with visibility,
  reduced-motion, resize, theme-change, and unmount handling.
- `components/aurora/Interactions.tsx`: reusable reveals, count-up, typewriter, and glow.
- `components/aurora/ProjectWindow.tsx`: illustrative HTML/CSS app windows.
- `components/aurora/ContactForm.tsx`: labeled fields, inline errors, and mailto draft.
- `public/Arjun_MB_Resume.pdf`: the supplied PDF, copied without changes.
- `tests/aurora-motion.test.mjs`: canvas lifecycle and reduced-motion regression checks.

## Approved content choices

- Keep Arjun M B, full-stack positioning, Bangalore, and the existing phone number.
- Combine Cashflow, MedixFlow, SSK Handlooms, InfinityTech, HireZap, and Chatify.
- Keep the existing detailed project and experience copy and current homepage URLs.
- Use 2016–2020 for the B.Tech education entry.
- Preserve all existing social links and access to `/myworks` and `/play`.

The original homepage and `lib/content.ts` contain different URLs for some projects.
This homepage deliberately uses the original homepage's `config.ts` destinations,
as requested. SSK Handlooms and Chatify therefore still have the existing portfolio
placeholder live URL. Cashflow and HireZap link to the GitHub profile given in the
reference; no project-specific repository or live URL was guessed.

The reference was read from the supplied Downloads `index.html`; no
`design-reference/index.html` was present in this checkout. Its standalone script
was reimplemented as React components and effects, rather than pasted into the app.

## Run

```powershell
npm.cmd run dev
```

Open `http://localhost:3000`. To use another port:

```powershell
npm.cmd run dev -- --port 3101
```

## Checks

```powershell
npm.cmd run lint
npm.cmd run typecheck
node --test tests/aurora-motion.test.mjs
npm.cmd test
npm.cmd run build
```

The contact form opens the visitor's email app with a draft. It does not send mail
or call the existing chat API. Resume downloads use the ordinary same-origin link
`/Arjun_MB_Resume.pdf` with the `download` attribute.

Dark mode was checked visually on desktop and mobile. Both system palettes and
reduced-motion styles are implemented; the canvas's live preference changes and
cleanup are covered by the regression tests. The available browser has no media
emulation control, so light mode and reduced-motion appearance were not visually
emulated. The browser download-event check timed out; PDF byte identity and link
attributes were verified separately.
