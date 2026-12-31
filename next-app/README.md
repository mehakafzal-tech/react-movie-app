# Movie Website

A Next.js movie browser built with TypeScript, React and Tailwind CSS. The home page loads a selection of movies from OMDb. Search by title, browse movie details on cards, and save or remove favourites in your browser.

## Run locally

Use Node.js 20.9 or newer and npm. From `next-app` run

```sh
npm ci
```

Copy `.env.example` to `.env.local` and set `OMDB_API_KEY` to your own OMDb API key. The key is read on the server. Do not commit `.env.local`.

```sh
npm run dev
```

Open the address printed in the terminal, usually http://localhost:3000. For a production check, run `npm run typecheck` and `npm run build`. Run `npm run start` after building to serve the production version. With a valid OMDb key configured, run `npm run test:smoke` after building to check routes and live search responses.

## Pages and limitations

- Home displays a movie selection and supports title searches.
- Favourites are stored in the current browser's localStorage. They do not sync across devices or accounts.
- Account is a placeholder. Firebase Authentication is postponed and login and registration are unavailable.
- Health reports the application and OMDb connection status with a timestamp.

## Deployment

Deploy the `next-app` directory as the project root on a Next.js-compatible host such as Vercel. Set `OMDB_API_KEY` in the host's environment settings for the desired deployment environments. Use `npm run build` as the build command. Check `/health` after deployment. The original Vite application remains in the repository root.
