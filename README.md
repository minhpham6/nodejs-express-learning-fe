# Social Network Frontend

A React 19 learning project using Vite, React Router, JavaScript and CSS Modules. Browse a paginated feed and open individual posts at `/posts/:postId`. When the API allows editing, create or update posts with an image preview, see validation messages and confirm deletion.

## Local setup

Install Node.js 24 and npm. Start the Express API in its own terminal, then run these commands from this repository.

```powershell
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Open http://localhost:5173. Use the same port as the development origin allowed by the API.

## Environment

Set `VITE_API_URL` to the public API base URL, such as `http://localhost:3000` locally or the HTTPS Render service URL in production. Leave off `/feed`. Restart Vite after changes. Vite embeds this value at build time, so rebuild after changing production settings. Keep database and Cloudinary credentials exclusively on the backend.

The feed uses the API's `canEdit` flag. Editing controls stay hidden until the server explicitly enables them. The public demo is read-only. For local CRUD, configure the API with `NODE_ENV=development` and Cloudinary credentials.

JPEG, PNG and WebP uploads up to 5 MB are supported. Editing without selecting an image preserves the previous one. Cloudinary URLs load directly and relative image paths resolve against the API. Original local files need to be available on that server.

## Checks and deployment

- `npm run lint` checks the source with ESLint.
- `npm run format` formats the project with Prettier.
- `npm run build` creates the production bundle in `dist`.
- `npm run preview` serves the build locally. Allow the preview origin on the API when testing across origins.

Use the Vite preset on Vercel with build command `npm run build` and output directory `dist`. Set `VITE_API_URL` before building and set the backend's `CLIENT_ORIGIN` to the exact Vercel origin without a trailing slash. The rewrite in `vercel.json` lets React Router handle direct links and refreshes on detail pages.
