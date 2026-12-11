# RSVP & Wishes → Google Sheets

Sheet: https://docs.google.com/spreadsheets/d/129uJM5aEskdaFGpUiPU4UmvheJBvSOopC0LmxzxHKw0/edit

1. Open the Google Sheet above (signed in as its owner).
2. Extensions > Apps Script.
3. Replace everything in `Code.gs` with `google-apps-script/code.gs`, then Save.
4. (Optional) Select the `setup` function and click Run once — this creates the
   **RSVP** and **Wishes** tabs with headers right away. Approve the permissions prompt.
   If you skip this, the tabs are created on the first submission.
5. Deploy > New deployment > type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the Web app URL (ends in `/exec`).
7. Paste it into `formsScriptUrl` in `src/config/wedding.ts`, then rebuild / redeploy the site.

Notes:
- After editing the script later, use Deploy > Manage deployments > Edit > Version: New version
  to keep the same URL.
- Wishes are saved to the sheet only; they are never shown on the invitation page.
