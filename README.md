# mariosoloviov.me

Next.js, TypeScript and Three.js, exported as static files for GitHub Pages.

- `npm install`, then `npm run dev` to work locally
- `npm run build` writes the finished site to `out/`
- `lib/hole-scene.ts`: the black hole and its physics
- `lib/objects.ts`: the 3D objects
- `lib/site.ts`: contact details, links and FAQ

Pushing to `main` publishes the site through `.github/workflows/deploy.yml`. In the repository, Settings > Pages > Source must be "GitHub Actions".
