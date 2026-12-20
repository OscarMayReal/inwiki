## InWiki
A simple internal wiki platform
InWiki is a simple internal wiki platforml, like Jira. it authenticated with KeyStone, and is multitenant, so can be run for multiple organizations. it also has webMCP support, so agents ca interact with it (requires a compatible harness, browser, and modelm like the chatGPT app with its internal browser and a terra/sol model)

## Requirements

- Node.js 20.9 or newer
- Bun 1.3.14

## Build

1. Install dependencies from the repository root:

   ```sh
   bun install
   ```

2. Configure the environment files before building:

   - `apps/web/.env` needs the web app and Keystone URLs and app ID.
   - `packages/backend/.env` needs the database URL, server port, web origin, and Keystone app credentials.

   Use the values for your environment; do not commit secrets.

### Environment variables

Copy each example file to `.env` in the same directory and fill in the values:

```sh
cp apps/web/env.example apps/web/.env
cp packages/backend/env.example packages/backend/.env
```

`apps/web/.env`:

| Variable | Purpose |
| --- | --- |
| `BACKEND_URL` | Backend origin used by the Next.js tRPC proxy (defaults to `http://localhost:3701`). |
| `NEXT_PUBLIC_APP_ID` | Keystone application ID used by the web client. |
| `NEXT_PUBLIC_KEYSTONE_URL` | Keystone API base URL. |
| `NEXT_PUBLIC_KEYSTONE_FRONTEND_URL` | Keystone frontend URL used for sign-in. |

`packages/backend/.env`:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection URL used by Prisma. |
| `PORT` | Backend HTTP port (defaults to `3701`). |
| `WEB_ORIGIN` | Web app origin allowed by the backend, such as `https://localhost:3700` in development. |
| `KEYSTONE_URL` | Keystone API base URL. |
| `APP_ID` | Keystone application ID. |
| `APP_SECRET` | Keystone application secret. Keep this private. |

3. Build and start the production web app and backend from the repository root:

   ```sh
   bun run start
   ```

This builds the app, then runs the web server on port `3700` and the backend on
the port configured by `PORT` (default `3701`). Press `Ctrl+C` to stop both.
To build without starting the servers, run `bun run build`.

To start only the web app after building:

```sh
cd apps/web
bun run start
```

For local development, run `bun run dev` from the repository root. The web app uses HTTPS in development.
