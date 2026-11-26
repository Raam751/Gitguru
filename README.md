# ☁ Gitguru

Learn Git through interactive lessons, recovery missions, and pull-request practice.

Maintained by [Raam751](https://github.com/Raam751).

## First release

- Interactive Git simulator and structured lessons across three difficulties
- Free-form playground with a live commit graph
- Three guided repository-recovery missions
- Daily recovery challenge, browser-local streaks, and shareable PNG result cards
- Offline pull-request simulation: submission, review, fixes, approval, and merge
- Sky-blue and cloud-white interface

The daily challenge rotates through three exercises. Practice is simulated; no real repository is changed. Progress is stored in the current browser. Existing optional arcade, shop, and certificate code is retained but not promoted in navigation.

## Develop

Use Node 22 LTS or 24 LTS.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The new features are at `/practice`.

```sh
npm run test:run
npx tsc --noEmit
npm run build
```

## Publish on GitHub Pages

Create `Raam751/Gitguru`, push this project, and select **GitHub Actions** in Settings → Pages. The deployment workflow builds the static `out/` directory for `https://raam751.github.io/Gitguru`.

Set `SITE_URL` to your deployment URL when building elsewhere. The optional account backend is off unless `NEXT_PUBLIC_ACCOUNT_API_URL` is set. To enable it, provision your own database and secrets following `worker/README.md`; the checked-in database ID is a placeholder.

## Maintainer notes

The project is distributed under the terms in LICENSE. Third-party dependency and font licenses remain applicable. Keep permission records privately with the project maintainer.

On Node 26, run tests with `NODE_OPTIONS=--no-experimental-webstorage npm run test:run -- --maxWorkers=2` to avoid its experimental storage conflicting with JSDOM.
