BROBSON — LIVING PORTRAITS & SKILLS UPDATE
========================================
This is an incremental GitHub Pages update to the website already deployed.
It does NOT change the private Google Sheet, Apps Script, deployment URL, guild
submission processing, approval system, analytics, or the published data schema.
Do not replace site-config.js, data.js, guild.js, content.js or site-api.js.

INSTALLATION
1. Extract the ZIP. Open the existing Brobson repository: 
   https://github.com/brobson-self-found/Brobson
2. On the main branch, choose Add file > Upload files. Drag in the four ROOT
   files index.html, app.js, style.css, living-bars.js. (Not the outer ZIP.)
   Use the existing repository root, not an extra nested folder.
3. Upload the assets and resources folders maintaining their exact paths.
   Verify that assets/frames/ contains all six supplied frame files,
   assets/ChallengeGuide.webp exists, and
   resources/Self-Found-Warband-Tracker.xlsx exists. The supplied assets folder
   includes the original Bjorbson.webp dossier needed for the face crop.
   In the GitHub web editor you can instead enter the existing assets or
   resources folders individually and drag files into the relevant folders.
   Commit the changes. Wait for GitHub Pages to finish successfully.
4. Hard refresh the live site:
   https://brobson-self-found.github.io/Brobson/
   Windows: Ctrl+F5. Mac: Command+Shift+R.
   The new index has versioned CSS/JS links to help prevent stale cache.

CHECK
- Overview (#rules): full original rules illustration visible directly
  beneath the hero without expanding anything; editable text follows.
- The Squad (#squad): Bjorbson shows his original black-bearded face,
  not the full dossier. The full dossier remains on his profile.
  Holy Light surrounds the face; the image itself does not move.
- Open Bjorbson's character page: profession bars display existing Sheet
  values, including Mining and Blacksmithing. When the skill level changes,
  publish website content in Sheets and refresh this page.
- Paladins and priests use Holy Light; mage/shaman use Frost Ward; other
  classes use Forge Embers. Future custom standalone portrait URLs remain
  supported. Reduced-motion users receive static frame PNGs and static skill bars.
- Resources (#resources): clicking the tracker download saves the illustrated
  public XLSX workbook. Confirm the direct link is reachable after deployment:
  https://brobson-self-found.github.io/Brobson/resources/Self-Found-Warband-Tracker.xlsx
  The link is to a public blank workbook, not the restricted admin sheet.
  Upload it to Google Drive and use File > Save as Google Sheets to make an
  independent Google Sheets copy; no public Google-native template is currently
  provisioned. The separate CSV and website starter stay available.

SOURCE NOTES
The canvas rendering functions are adapted from the retrieved
Brobson-Animation-Lab.html, also supplied inside the Animated Graphics Pack.
The concept GIFs in that pack contain fixed fictional values so they are not
used as live skill displays. The Mining theme is an additional equivalent
using the same original renderer and accurate values. The transparent animated
WebPs and matching reduced-motion PNGs are exact assets from the Animated
Portrait Frames pack. The dossier is not altered; only the CSS viewport changes.
Existing site APIs and permissions remain unchanged.
