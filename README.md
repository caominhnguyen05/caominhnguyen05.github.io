# Cao Minh Nguyen — Portfolio

Hi, this is the project for my personal portfolio website, which I built with Next.js, React and TypeScript. It shows my career as an interactive transit map.

The website shows my projects, working experience, education, and skill set. Feel free to reach out if you want to connect! 

[Portfolio website](https://caominhnguyen.vercel.app/)

## Run locally

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). On Windows PowerShell, use `npm.cmd` if script execution is restricted.

Development uses `.next-dev/`; production builds use `.next/`. Keeping these generated folders separate prevents a production build from replacing files used by an active development preview.

## Repository structure

- `src/app/data/`: all text on the site. Roles, projects and degrees each have an `id` and the `lines` they sit on.
- `src/app/data/route-map.ts`: the stations and track geometry of the map. Each station links to one of those ids.
- `src/app/components/`: page sections, the map (`route-map/`) and the scrolling track (`track/`).
- `cv/cv.html`: source of the downloadable CV. Run `npm run cv` after editing it.
- `public/`: images and the CV.
- `tests/`: browser tests. Run `npm run build`, then `npm run test:e2e`.

## Contact

- Email: `minhnc2005@gmail.com`
- [GitHub](https://github.com/caominhnguyen05)
- [LinkedIn](https://www.linkedin.com/in/caominh-nguyen/)
