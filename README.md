# Social Network

A responsive photo feed built with React, Vite, React Router and CSS Modules. Visitors can browse the paginated feed and open permanent links to individual posts. Members can publish photos, preview images, edit their own posts and confirm deletions.

## Getting started

Use Node.js 24 or 26 and npm. Start the companion Express API first. Run these commands in the frontend repository.

```powershell
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Open http://localhost:5173. The local API accepts this origin. The only frontend variable is `VITE_API_URL`, the API base URL without `/feed`. The example uses `http://localhost:3000`. Restart Vite after changing it. All Vite client variables are public. Keep database, signing and Cloudinary credentials on the backend.

## User flow

1. Browse the feed at `/` or open a post at `/posts/:postId`.
2. Register at `/signup` with a display name, email and matching passwords. Successful registration redirects to `/login`.
3. Log in to create posts. Choose a JPEG, PNG or WebP image up to 5 MB and enter at least five characters for both title and content.
4. Edit and delete controls appear only on posts linked to your account. Omitting a replacement image preserves the original. Older posts with a display name alone remain public and cannot be claimed.
5. Log out from the header to return to guest access.

## Session handling

AuthProvider holds the user and access token in React memory. A page refresh or a new tab requires a new login. There is no refresh token or persistent browser token storage. Expiry or a 401 on an authenticated request clears the session and offers a login link. Invalid login credentials produce an error on the form.

The API client sends a bearer token on protected requests to the configured backend. It supports JSON and browser-generated multipart boundaries. The server checks ownership independently on every edit or delete.

## Quality checks

- `npm run lint` checks JavaScript and React hooks.
- `npm run format` formats source files with Prettier.
- `npm run build` generates the production bundle in `dist`.
- `npm run preview` serves the build locally. Use an API configuration that allows the preview origin.

For a manual authorization check, sign in with two test accounts in separate tabs. Create a post as one account and verify the other can read it without seeing edit or delete controls. Refresh to check guest mode.

## Vercel

Use the Vite preset, `npm run build` and output directory `dist`. Set `VITE_API_URL` to the public HTTPS Render endpoint before building. Update the API's `CLIENT_ORIGIN` to the exact Vercel origin without a trailing slash. Rebuild after changing the API URL. The rewrite in `vercel.json` supports direct links to the login, signup and detail routes.
