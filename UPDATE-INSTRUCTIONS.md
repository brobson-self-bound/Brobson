# Brobson's Self-Found — community & statistics update

This is an upgrade to the existing GitHub Pages site, not a new site. Keep the current repository, existing artwork and private Google Sheet. **Do not replace site-config.js.** This package intentionally omits it so the existing public Apps Script deployment URL is retained.

## 1. Upgrade the private control panel first (one time)

1. In your existing private Google Sheets control panel (the one named Brobson-Guild-and-Roster), use **File → Make a copy** to create a backup for yourself. Keep the original Restricted.
2. Open the original sheet, then **Extensions → Apps Script**. In your existing project, copy all text from the ZIP's `setup/GuildPages.gs` into the existing Code.gs, replacing that file's contents. Save. Do not copy the code into a new project.
3. Return to the original spreadsheet and refresh it. Use **Website control → Install community and analytics upgrade**. Authorize the script as the sheet owner/editor if requested. If it reports occupied P:T columns, stop and check them instead of deleting anything.
4. The upgrade adds fields to Series Overview, Resources and Guild Info; it adds Armory URL, short introduction, Featured?, approved portrait URL and gear notes to Guild and Guild Submissions; it creates the private Analytics tab. It preserves existing custom copy, and refreshes the public snapshot. Older unchanged default text is replaced with the concise version. Guild information remains in Coming soon until you publish it.
5. Go back to Apps Script. **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. Keep the existing web app deployment, running as the owner, and its existing public access setting for visitor submissions. Do not create a different /exec URL. If asked to grant access, follow Google's authorization prompts. Do not make the spreadsheet public.
6. Before updating GitHub, confirm the existing site still loads and the Apps Script deployment can receive submissions. If it is not reachable, recheck its /exec URL and access setting. Check the Apps Script Executions list for errors. The installer must succeed before the new endpoint is deployed.

## 2. Update GitHub Pages

Open the existing repository at https://github.com/brobson-self-found/Brobson.
Extract the ZIP on your computer. Replace the corresponding files on the main branch, preserving paths:

- Root: index.html, app.js, content.js, content-fields.json, guild.js, site-api.js, style.css
- assets/ChallengeGuide.webp
- resources/Self-Found-Warband-Tracker.xlsx
- setup/GuildPages.gs (optional to keep repo's setup reference current; no private settings or secrets are contained in this file)
- UPDATE-INSTRUCTIONS.md (optional)

Keep all other old files, including data.js, assets, website starter ZIP, original CSV, and especially site-config.js. Commit. Wait for GitHub Pages deployment to succeed, then hard-refresh your live site.

## 3. Test the update

- Open https://brobson-self-found.github.io/Brobson/ without a hash in the address. Series Overview should be the landing page. Click Squad; Bjorbson's first slot uses the black-bearded portrait and live roster text.
- Open Resources; download the decorated XLSX. No private/admin control panels are present. The separate CSV remains available for the independent website starter.
- Open Guild; submit a real level-10+ character's official Forever Armory profile URL, a story and a short summary, with consent. A new browser tab should confirm whether the submission was received. Look at Guild Submissions in your private sheet for a new Pending row.
- To feature a community member, verify the Armory link and story, correct the character name if necessary, optionally add an approved portrait URL (use artwork you are allowed to share) and gear notes, set Featured? to Yes, and set status Approved. Run Website control → Publish guild changes. Only approved rows enter the public snapshot. Pending, rejected and hidden entries remain private. To unfeature, change Featured? to No and republish. To remove the profile from public view, set status Hidden and republish.
- Choose an editable community CTA link in Guild Info (e.g., a Discord invitation you intend to share), then publish website content. Until then the button links to the official WoW Forever website.
- Visit overview, squad, guild and resources, click a download and a social link. Check the Analytics tab: a daily UTC row should accumulate counters. Do not expect exact totals or unique visitor counts; privacy opt-outs, failed calls, bot activity, rate caps, or Apps Script limits can affect totals. Successful submissions are counted on the server only after saving. The public website has no admin analytics read endpoint.

## 4. Everyday editing

Continue to use the **existing private control workbook** and Website control → Publish website and guild changes. Existing fields and rows remain. For the overview, the fifth rule is listed as rule_5 but displayed as rule four (two professions); flexibility is displayed last. New community fields control the spotlight and Start today link. The original illustrated rules guide is an optional expandable image; it is a historical design reference, not automatically updated as text changes.

The public submission form does not ask for real-world contact information. The Armory URL opens the live Blizzard profile; automatic scraping or gear/portrait import is not included. Admins can manually add a verified permitted portrait and gear notes. A confirmed official API and server-side credentials would be required for a future automated integration. Official Armory: https://worldofwarcraft.blizzard.com/en-us/forever/us/armory

The Analytics tab stores **daily aggregate counts**, not IP addresses, names, cookies, unique IDs, exact URLs or raw visitor activity. Browser analytics respects Global Privacy Control/Do Not Track when signaled. Counted events are page views, character clicks, Armory clicks, Twitch/YouTube clicks, Start today, submit-form entry, spotlight story clicks, resource downloads/printing and accepted forms. Public counters are best-effort (not audit-grade); capped at 5,000 total events per UTC day, and can include bot/repeated activity. Do not publish or share this admin tab if you want the statistics private. Google/GitHub may separately maintain their own service logs.

## Rollback

If the update fails, restore the previous GitHub commit and select the prior Apps Script deployment version under Manage deployments. Use the backup to recover spreadsheet content if necessary. The installer is designed to be safe to run again when new fields are already present; it does not reset approved entries or existing stats.
