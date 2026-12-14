# Website leads to Google Sheet

1. Create a Google Sheet. Open **Extensions > Apps Script**.
2. Replace the code with `Code.gs` and check `NOTIFY_EMAIL`.
3. **Project Settings > Script Properties**: add `SECRET` with a long random value.
4. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Authorize, then copy the `/exec` URL.
5. In Vercel, **Project > Settings > Environment Variables**, add:
   - `LEADS_WEBHOOK_URL` = the `/exec` URL
   - `LEADS_WEBHOOK_SECRET` = the same value as `SECRET`
6. Redeploy, submit a test enquiry, and check the Sheet and the email.

Never commit the secret to this repository.
