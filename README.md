# Brobson — GitHub Pages

A static site, with the original themed artwork, plus a separate Google Apps Script web app. No Cloudflare or paid host needed.

## 1. Create the public website
- Keep the Google workbook **Restricted** and share edit access only with the authorized Google accounts.
- Use a clean **public** GitHub repository. If your existing Brobson repository has only public website code and no secret/private history, you can use it. Otherwise, create a separate new public repository.
- Extract this ZIP, then upload the files and folders inside Brobson-Pages to the repository root (index.html must be at the root).
- GitHub repository Settings → Pages → Source: Deploy from a branch → main → / (root) → Save.
- The GitHub Pages URL is listed on that settings screen.

The artwork and default content work before the spreadsheet connection. The guild submission form is disabled until configured.

## 2. Connect the existing, decorated Google workbook
No need to recreate or import another spreadsheet. Keep its current art, tabs and data.
- If the existing hosted site has submissions, use its old Apps Script menu to pull new submissions before replacing that script. Keep a backup of the current Apps Script first.
- In the spreadsheet menu, Extensions → Apps Script. Replace the old Code.gs content with the entire contents of setup/GuildPages.gs. Save.
- Return to the sheet, reload, then choose Website control → Connect this private workbook. Authorize the script when Google asks. This creates a hidden public-data-only snapshot tab, not a public spreadsheet. Don't manually edit this tab.
- Apps Script → Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone (anonymous visitors need this to submit). Deploy. Copy the web app address ending in /exec. This exposes only the controlled public endpoint; it does not grant access to the spreadsheet itself.
- In GitHub, edit site-config.js, place the /exec URL between the quotes, and commit. The URL is intentionally public; it is not a password. Do not upload the private spreadsheet, private accounts' details, old sync keys, or credentials.
- Wait for Pages to redeploy. Visit the public URL in an incognito window.

## 3. Everyday edits
- Edit Roster, Site Settings, Series Overview, Why RP, Resources, and Guild Info. Then choose Website control → Publish website content and roster.
- Guild Info: choose Coming soon until ready. Enter all guild details, then choose Published and publish the content.
- Public guild submissions arrive directly in Guild Submissions as Pending. Only authorized spreadsheet editors can see them or change approval statuses.
- Choose Approved on a row and use Website control → Publish guild changes. To remove a post mark Hidden or Rejected, then publish again. Guild tab supports manually authored posts too.
- Website control → Publish website and guild changes publishes both at once.
- Do not change field keys or move the header row; the menu can freeze headers and warn on edits to keys.

## 4. Test before sharing
- Check the existing roster, images, and all pages.
- Visitor: submit a test guild profile. A new tab confirms whether it has been saved.
- Administrator: confirm the entry is Pending and absent from the public site. Approve it, publish guild changes, refresh the public site and verify it appears. Hide it, publish again, and verify it disappears.
- Verify the Sheet itself is NOT accessible in incognito. Don't enter confidential information into website-facing fields. Approved posts are public.
- The Apps Script intake has simple limits and a honeypot, not a full moderation/spam defense. Google and GitHub may enforce their service quotas. The GitHub Pages version was checked locally against a mock of the actual workbook; live Google permissions and deployment must still be tested.

No changes are made to the existing ChatGPT-hosted website by uploading this ZIP, but replacing its old Apps Script ends its polling connection to the private workbook. Any later submissions on an old hosted version would not enter this new queue. Retire the old link when the new site is tested.
