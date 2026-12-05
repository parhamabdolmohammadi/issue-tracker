# Issue Tracker

A full-stack issue tracker built with **Next.js 16**, **Prisma 7** and **MySQL**. Create, edit and assign issues, filter and sort them, and follow progress on a dashboard with a summary and chart.

## Features

- **Dashboard**: issue counts by status (Open, In Progress, Closed), a bar chart, and the latest issues with their assignees
- **Issue list**: filter by status, sort by column, and page through issues 10 at a time
- **Create and edit issues** with a Markdown editor, validated on the client and the server with Zod
- **Issue details** with rendered Markdown and a status badge
- **Assign issues** to users from a dropdown, or unassign them
- **Delete issues** with a confirmation dialog
- **Google sign-in** with Auth.js. Creating, editing, assigning and deleting require a signed-in user.
- **Loading skeletons** while pages load, and a toast message if assigning an issue fails
- **SEO metadata** for every page

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components), React 19, TypeScript |
| Database | MySQL ([TiDB Cloud](https://tidbcloud.com) in production) with [Prisma ORM 7](https://www.prisma.io) and the MariaDB driver adapter |
| Auth | [Auth.js (NextAuth v5)](https://authjs.dev) with Google OAuth and the Prisma adapter |
| UI | [Radix UI Themes](https://www.radix-ui.com/themes), Tailwind CSS 4, React Icons |
| Forms and validation | React Hook Form, Zod |
| Data fetching | TanStack Query, Axios |
| Charts and Markdown | Recharts, EasyMDE / SimpleMDE, React Markdown |
| Hosting | [Vercel](https://vercel.com) |

## Getting started

### Prerequisites

- Node.js 20 or newer
- A MySQL-compatible database: MySQL 8 on your machine, or a free [TiDB Cloud Starter](https://tidbcloud.com) cluster
- A Google OAuth client for sign-in

### 1. Clone and install

```bash
git clone https://github.com/parhamabdolmohammadi/issue-tracker.git
cd issue-tracker
npm install
```

### 2. Set up environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | MySQL connection string, e.g. `mysql://USER:PASSWORD@localhost:3306/issue_tracker`. For TiDB Cloud, add `?sslaccept=strict` to the end to turn on TLS. |
| `AUTH_SECRET` | Secret used to sign sessions. Generate one with `npx auth secret`. |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |

To get the Google credentials, create an **OAuth client ID** (type: Web application) in [Google Cloud Console](https://console.cloud.google.com/apis/credentials) and add this authorized redirect URI:

```
http://localhost:3000/api/auth/callback/google
```

### 3. Set up the database

Create the tables from the Prisma migrations and generate the Prisma client:

```bash
npx prisma migrate dev --config prisma7.config.ts
```

The Prisma config lives in `prisma7.config.ts`, so pass `--config prisma7.config.ts` to every Prisma CLI command.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio --config prisma7.config.ts` | Browse and edit the database in a web UI |

## Project structure

```
app/
├── page.tsx              # Dashboard (summary, chart, latest issues)
├── issues/
│   ├── page.tsx          # Issue list with filter, sort and pagination
│   ├── new/              # New issue form
│   ├── [id]/             # Issue details, assign, edit and delete
│   └── _components/      # Shared issue form
├── api/
│   ├── issues/           # POST /api/issues, PATCH and DELETE /api/issues/:id
│   ├── users/            # GET /api/users (for the assignee dropdown)
│   └── auth/             # Auth.js routes
├── Components/           # Reusable UI (pagination, status badge, skeletons, ...)
└── generated/prisma/     # Generated Prisma client (git-ignored)
prisma/
├── schema.prisma         # Data model: Issue, User, Account, Session, ...
├── migrations/           # Database migrations
└── client.ts             # Shared Prisma client
auth.ts                   # Auth.js configuration
proxy.ts                  # Protects /issues/new and /issues/:id/edit
prisma7.config.ts         # Prisma CLI configuration
```

## Deployment

The app is deployed on **Vercel**, with the database on **TiDB Cloud Starter** (a free, MySQL-compatible serverless database).

1. Create a TiDB Cloud Starter cluster, then create the database in its SQL Editor:
   ```sql
   CREATE DATABASE issue_tracker;
   ```
2. Copy the connection string from **Connect**, end it with `/issue_tracker?sslaccept=strict`, and run the migrations against it:
   ```bash
   npx prisma migrate deploy --config prisma7.config.ts
   ```
3. Import the GitHub repository in Vercel and add the environment variables `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`.
4. In Google Cloud Console, add the production redirect URI:
   ```
   https://<your-domain>/api/auth/callback/google
   ```

Every push to `main` redeploys the app. The build script runs `prisma generate` first, because the generated client isn't committed.

## Notes

- **Schema changes:** run `npx prisma migrate dev` against a local database, then `npx prisma migrate deploy` against production. Don't run `migrate dev` against TiDB Cloud.
- **TLS:** `prisma/client.ts` turns on TLS when `DATABASE_URL` contains `sslaccept`, so the same code works with local MySQL and TiDB Cloud.

## Acknowledgements

Built while following [Code with Mosh](https://codewithmosh.com)'s Next.js course.
