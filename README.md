# Brobson's Self-Found — independent website

The same illustrated website, character roster, guild hall, overview, Why RP and resource pages, with a Cloudflare Worker and D1 database. All artwork is included. No account credentials, private spreadsheet, sync key, or private community submissions are included. The public site is hosted by Cloudflare; GitHub owns the source and version history. GitHub Pages alone cannot run this backend.

## 1 — Put this project in your GitHub account

1. Create a **private** repository named `brobson-self-found` at https://github.com/new.
2. Extract the ZIP. Use GitHub **Add file > Upload files** and drag the **contents** of the extracted folder, including the folders, not the ZIP. At the repo root you should see `public/`, `worker/`, `migrations/`, `tests/`, `package.json`, `wrangler.toml`, and this README.
3. Commit to the main branch. If using GitHub Desktop, clone your repo, copy the files, commit, and push.

## 2 — Set up Cloudflare on your own free account

1. Log into https://dash.cloudflare.com/ and choose Workers & Pages / D1. Create a D1 database called `brobson-self-found`.
2. In GitHub edit `wrangler.toml`; replace `REPLACE-WITH-YOUR-D1-DATABASE-ID` with the database ID shown in Cloudflare. Do not enter secrets in this file.
3. In the Cloudflare dashboard, create a Worker by importing your Git repository. Select your private GitHub repo, root directory (the repo root), no framework build command, and deploy command `npx wrangler d1 migrations apply brobson-self-found --remote && npx wrangler deploy`. Applying migrations before deploy requires the build's API token to have D1 edit permission. If the build token cannot apply migrations, run them from an authenticated local terminal as described below, then use `npx wrangler deploy` as the Git deployment command.
4. Alternatively, from an authenticated computer with Node.js and npm installed, run:
   ```
   npm install
   npx wrangler login
   npx wrangler d1 migrations apply brobson-self-found --remote
   npx wrangler deploy
   ```
5. In Cloudflare Worker > Settings > Variables and Secrets, add a **Secret** named `GUILD_SYNC_KEY`. Use a newly generated, high-entropy random string (at least 32 random characters) from a password manager. Keep it private. CLI alternative: `npx wrangler secret put GUILD_SYNC_KEY` (interactive input).
6. Check the assigned HTTPS workers.dev link. Open /#squad and /#guild. The public board should load even though it starts empty. Do not disconnect the old project yet.

## 3 — Connect the existing private Google Sheet after the new site is ready

1. Verify that the sheet's General access is Restricted and only trusted editors are invited. Editors of the bound script can access its script properties, so grant editor access only to admins. Do not share the sheet or its contents in GitHub.
2. In its existing Apps Script Project Settings > Script Properties, temporarily copy the old `GUILD_SYNC_KEY` value to a new property `OLD_GUILD_SYNC_KEY`. Then replace `GUILD_SYNC_KEY` with your new Cloudflare secret and create `SITE_URL` with the new HTTPS workers.dev origin (no paths).
3. Replace the script in Code.gs with the complete `public/resources/GuildSync.gs` from this repo. Save and refresh the Google Sheet. Existing installed intake triggers may begin using the NEW site as soon as the code/properties are changed; do this during a brief maintenance window.
4. In the Website control menu, choose **Import previous site submissions**. This copies existing entries (including pending/rejected/hidden) from the old site's authenticated review endpoint, preserving IDs and statuses. The old endpoint returns at most 1,000 rows. If it reaches that cap, the import halts and a complete backup must be arranged. This import is safe to repeat, but it does not overwrite rows already imported. The new database does not contain old data until this step.
5. Reconcile old site and sheet review statuses. Publish website content and roster; then publish guild changes after checking all imported statuses. Enable automatic intake (5 minutes). Approvals stay private until published. Do not add private personal data to public content or approved entries.
6. Test privately: submit a clearly labeled test character on the new guild page, pull entries, check it stays hidden while Pending, approve and publish, check the public board, then set Hidden and publish again. Change one roster field and publish; verify the public character page reflects it. Test reopening the site in a signed-out browser, where admin records must be inaccessible.
7. Once all tests pass, do a last reconciliation/import while the original site is still available, remove OLD_GUILD_SYNC_KEY, and distribute the new site URL. Retain old site until you're confident no submissions are missing. If necessary, repeat migration during the final cutover.

## 4 — Private admin access

The new site's admin screen keeps the existing review UI but replaces ChatGPT-specific sign-in. Authenticated access to the Restricted Google Sheet is the admin identity boundary. In your sheet choose **Website control > Open private guild admin**. Click the link in its dialog within two minutes. The link is single-use and authenticates a one-hour browser session. It does not expose your permanent sync key. Anyone with the sheet's editor access (or its private script key) must be treated as an authorized admin. Never distribute a one-time link to someone else. You can also do all approval and rejection work directly in the Google Sheet.

## Local testing and backups

`npm test` runs the included Node 24+ test against an SQLite implementation of the D1 API. The test covers no unauthenticated access, pending/approved visibility, one-use links and sessions, logout, private site configuration, and idempotent import. It is not a live Cloudflare test.

Database backups can be exported locally using Cloudflare Wrangler or the authenticated `/api/guild/admin/export` endpoint. Treat those exports as private, never as public site assets or GitHub files. The old ChatGPT site is not modified by this migration package.

Official documentation:
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/d1/reference/migrations/
- https://developers.cloudflare.com/workers/configuration/secrets/
