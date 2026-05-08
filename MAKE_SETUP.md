# Make setup for Immo ALL IN

Recommended MVP stack:

- GitHub Pages for hosting
- Make custom webhook for form intake
- Email notification to `aiadoptor@gmail.com`
- Google Sheets as the first lightweight CRM table
- Optional later step: Supabase/PostgreSQL using `supabase-schema.sql`

## Why Make first

Make is the best first step for this project because it is inexpensive, visual, and does not require a backend server. One website form submission can trigger:

1. a notification email to the team;
2. a new row in Google Sheets;
3. later, an insert into Supabase;
4. later, a welcome email or private-property alert.

## Scenario 1: website lead to email and sheet

1. Create a Make account.
2. Create a new scenario.
3. Add module `Webhooks` -> `Custom webhook`.
4. Name it `immo_all_in_website_lead`.
5. Copy the webhook URL.
6. Open `site-config.js` and paste it:

```js
window.IMMO_ALL_IN_CONFIG = {
  notificationEmail: "aiadoptor@gmail.com",
  formEndpoint: "PASTE_MAKE_WEBHOOK_URL_HERE",
  formEndpointMethod: "POST",
  formEndpointMode: "cors",
  formEndpointContentType: "application/json",
};
```

7. In Make, click `Run once`.
8. Submit a test form on the website.
9. Make will capture the JSON payload.
10. Add module `Gmail` or `Email` -> send an email to `aiadoptor@gmail.com`.
11. Add module `Google Sheets` -> add a row.
12. Turn the scenario on.

## Recommended Google Sheet columns

- created_at
- record_type
- preferred_language
- first_name
- last_name
- email
- phone
- budget
- goal
- client_type
- preferred_contact
- consent_processing
- consent_newsletter
- page_url

## Later Supabase step

When the lead flow is stable, create a Supabase project, run `supabase-schema.sql`, and add a Make module that inserts records into:

- `clients`
- `client_preferences`
- `consents`
- `inquiries`

Do not expose Supabase service-role keys in frontend JavaScript.
