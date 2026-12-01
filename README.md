# INDGEOX Geospatial Technologies

Production website for **INDGEOX Geospatial Technologies Private Limited**,
built around the tagline **Precision Beyond Boundaries**.

## Project overview

This is a single Next.js full-stack application for presenting INDGEOX
services, applications and a public enquiry form. The website does not
include authentication, an admin dashboard or geospatial processing tools.

## Technology stack

- Next.js App Router and TypeScript
- Tailwind CSS
- Motion for React and Lucide React
- React Hook Form and Zod
- Supabase PostgreSQL
- Resend
- Vercel deployment

## Local installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and provide values for:

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase service-role key |
| `RESEND_API_KEY` | Server-only Resend API key |
| `CONTACT_TO_EMAIL` | Recipient for new enquiries |
| `CONTACT_FROM_EMAIL` | Verified sender address used by Resend |

Never expose these values with `NEXT_PUBLIC_` prefixes or commit `.env.local`.

## Supabase setup

1. Create a Supabase project.
2. Run [supabase/schema.sql](./supabase/schema.sql) in the SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase URL and server-only service-role key.

The service-role key is used only by the server route. The public browser
never connects to Supabase for form submissions. The schema enables Row Level
Security and revokes direct table access from anonymous and authenticated API
roles; re-run the security statements for any table created before this schema
was applied.

## Resend setup

Create a Resend API key, add it to `.env.local`, set `CONTACT_TO_EMAIL`, and
verify the domain used by `CONTACT_FROM_EMAIL`. The contact route sends
notifications with the visitor's address as `Reply-To`, never as the sender.

## Contact form setup

The `/contact` form validates input in the browser and again in
`/api/contact`. A valid submission is stored in Supabase before a Resend
notification is attempted. If email delivery fails, the stored enquiry
remains successful and the server logs a safe failure message. Production
rate limiting should be added at the infrastructure layer when deploying.

## Development and production

```bash
npm run dev
npm run lint
npm run build
npm run start
```

The contact page renders without external credentials. Until Supabase and
Resend are configured, valid submissions return a safe server configuration
error and are not stored or emailed.

## Render deployment for testing

Create a standard Render **Web Service**; do not use a Blueprint:

1. Push the repository to GitHub and make sure the branch you want to test has
   the latest changes.
2. In Render, choose **New +** → **Web Service**, connect the GitHub repository,
   and select the branch to deploy.
3. Configure the service:
   - **Language:** Node
   - **Build Command:** `npm ci && npm run build`
   - **Start Command:** `npm run start`
   - **Instance Type:** Free (for testing)
   - **Health Check Path:** `/`
4. Create the Web Service and wait for the first deployment to complete. Open
   its `onrender.com` URL to test the public pages.
5. To test contact submissions, open the service's **Environment** settings and
   add the five variables listed in [Environment variables](#environment-variables)
   with valid Supabase and Resend credentials. Keep the Supabase service-role
   key and Resend key server-only. Save the changes and redeploy. Without
   these variables, the contact page renders but submissions are not stored
   or emailed.

Render's free service may spin down after inactivity, so its first request after
a quiet period can take longer. The test service uses ephemeral storage; do not
rely on local files persisting between deploys or restarts.

## Vercel deployment

1. Import the repository into Vercel.
2. Keep the framework preset as **Next.js** and use the default build command.
3. Deploy without environment variables if you only need to preview the public
   website. The contact page will continue to render.
4. Later, add the variables from `.env.example` to the Vercel project
   environment settings after the company domain and mailbox are available.
5. Redeploy after configuring Supabase and Resend, then run the contact
   integration test.

## Future domain and service configuration

No company domain is configured in this repository yet. After purchasing the
domain, connect it in Vercel and verify the same domain with Resend before
setting `CONTACT_FROM_EMAIL`. Supabase schema setup is documented above.
