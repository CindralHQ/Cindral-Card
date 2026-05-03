# Cindral Contact Form

Lead capture website for `card.cindral.org`. The page collects a lead's name,
organization, phone, email, preferred communication mode, and additional notes,
then appends the submission to Google Sheets.

## Local Development

This app uses Next.js 16 and requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Google Sheets Setup

1. Create a Google Sheet and set `GOOGLE_SHEETS_SHEET_NAME` to the tab name you want, for example `BusinessCards`.
2. The API will create that tab and header row automatically if they do not exist. If you create it manually, use these columns in row 1:

```text
Submitted At | Name | Organization Name | Phone | Email | Preferred Mode | Additional Notes
```

3. Create a Google Cloud service account with Google Sheets API access.
4. Share the Google Sheet with the service account email as an editor.
5. Set the environment variables from `.env.example` in local or Vercel settings.

The API route appends rows through `POST /api/leads`. Credentials stay on the
server and are never sent to the browser.
