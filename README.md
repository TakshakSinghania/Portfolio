# Takshak Singhania's portfolio

The source of my personal site: **[portfolio-takshak.vercel.app](https://portfolio-takshak.vercel.app)**

I'm an ECE undergraduate at IIIT Bhopal who builds full-stack applications and backend systems. The site shows what I've built and how each project works.

## What's on it

- **A project wall that never ends.** Move the mouse and the wall slides to show you what's in that direction. On a phone, swipe it. Every brick opens a case study covering the problem, how it works and why I built it that way.
- **A crowd that notices you.** People walk past at the top of the page. At the bottom they stop, look at your pointer, jump under it and do a wave.
- **My resume**, to read on the page or download.

Everything on the wall is also in a plain list below it, for keyboards and screen readers. If you have reduced motion turned on, the wall and the crowd at the bottom stay still, and you can drag the wall yourself.

## Projects

| Project | What it is | Links |
|---|---|---|
| Sentosa | QR table ordering for restaurants, with a live kitchen display | [Live](https://sentosa-qr-ordering-client.vercel.app) · [Code](https://github.com/TakshakSinghania/sentosa-qr-ordering) |
| PayFlow | Payment lifecycle engine with queued webhook delivery | [Code](https://github.com/TakshakSinghania/Payflow) |
| Routewise | Route finding and delivery-tour planning on real street maps | [Live](https://routewise-seven.vercel.app) · [Code](https://github.com/TakshakSinghania/routewise) |
| GhostTyper Pro | Types code out in the background with human-like timing | [Code](https://github.com/TakshakSinghania/ghosttyper-pro) |
| Vox | AI platform with real-time voice, streaming chat and an image studio | [Live](https://vox-ai-platform.vercel.app) · [Code](https://github.com/TakshakSinghania/Vox-ai-platform) |
| FlowForge | Distributed job queue and workflow engine | [Code](https://github.com/TakshakSinghania/FlowForge) |
| Rickety | A café website where every table wobbles | [Live](https://rickety.vercel.app) · [Code](https://github.com/TakshakSinghania/Rickety) |
| Shh | A portfolio told by a bedroom while its owner sleeps | [Live](https://shh-takshak.vercel.app) · [Code](https://github.com/TakshakSinghania/Shh) |

## Built with

Next.js 15, React 19, TypeScript and Tailwind CSS. Framer Motion and GSAP handle animation, Lenis handles smooth scrolling, and Vercel hosts it.

## Run it locally

You need Node.js 18.18 or later.

```bash
git clone https://github.com/TakshakSinghania/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). `npm run lint` checks the code and `npm run build` makes a production build.

## Where things are

| To change | Edit |
|---|---|
| Projects and case studies | `src/data/projects.ts` |
| Resume text, skills and contact links | `src/data/resume.ts` |
| The resume PDF | `public/resume.pdf` |
| Colours | `tailwind.config.ts` |
| The project wall | `src/components/projects/BrickWall.tsx` |
| The crowd in the footer | `src/components/layout/WaitingCrowd.tsx` |

Pushing to `main` updates the live site.

## Contact

[LinkedIn](https://www.linkedin.com/in/takshak-singhania/) · [GitHub](https://github.com/TakshakSinghania) · [CodeChef](https://www.codechef.com/users/takshak19)
