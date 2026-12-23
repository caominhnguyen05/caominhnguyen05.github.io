# Cao Minh Nguyen — Portfolio

Hi, this is the project for my personal portfolio website, which I built with Next.js, React and TypeScript.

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

- `src/app/data/`: all text on the site. Roles, projects and degrees each have an `id`, used as their link anchor.
- `src/app/components/`: page sections and the line beside them (`track/`).
- `cv/cv.html`: source of the downloadable CV. Run `npm run cv` after editing it.
- `og/og.html`: source of the picture shown with shared links. Run `npm run og` after editing it.
- `public/projects/`: full project pictures, as WebP. Run `npm run thumbs` after adding or changing one, to update the small versions in `thumbs/`.
- `public/`: images and the CV.
- `tests/`: browser tests. Run `npm run build`, then `npm run test:e2e`.

## Contact

- Email: `minhnc2005@gmail.com`
- [GitHub](https://github.com/caominhnguyen05)
- [LinkedIn](https://www.linkedin.com/in/caominh-nguyen/)
