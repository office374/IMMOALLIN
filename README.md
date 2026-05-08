# Immo ALL IN static MVP

Mobile-first sales funnel prototype for buying, investing, renting and selling property in Austria.

## Open locally

Open `index.html` directly in a browser.

The prototype has no build step. Form submissions are stored in `localStorage` as demo records:

- `immo-all-in-client-leads`
- `immo-all-in-client-preferences`
- `immo-all-in-owner-leads`

## Included

- RU / EN / DE language switcher
- Private Buyer List lead funnel
- Mobile sticky CTA
- Swipe-style property cards on mobile
- Buying in Austria explainer
- Estimated purchase-cost calculator
- Owner lead form
- Legal draft pages: `impressum.html`, `privacy.html`, `terms.html`
- Supabase/PostgreSQL CRM schema: `supabase-schema.sql`
- Immo ALL IN Instagram archive assets in `assets/instagram/`

## Production notes

- Verify final legal company data, address, email, phone and brokerage details before launch.
- Connect forms to a webhook, Supabase Edge Function or CRM automation.
- Add hCaptcha and server-side validation.
- Verify adapted property details before publication.
- Add newsletter double opt-in and unsubscribe handling.
- Confirm that all adapted Instagram archive media is approved for website publication.

## Publishing to GitHub Pages

This is a static site, so it can be published from the repository root without a build step.

1. Create a new GitHub repository, for example `immoallin`.
2. From this folder, initialize Git and push the files:

```bash
git init
git add .
git commit -m "Initial Immo ALL IN landing page"
git branch -M main
git remote add origin https://github.com/immoallin/immoallin.git
git push -u origin main
```

3. In GitHub, open the repository, then go to `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub will publish the site at `https://immoallin.github.io/immoallin/` after the Pages deployment finishes.

If you want the cleaner root URL `https://immoallin.github.io/`, name the repository `immoallin.github.io` instead.

Official references:

- GitHub Pages publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub large file guidance: https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github

## Form delivery

By default, forms are saved locally in the visitor browser as prototype records:

- `immo-all-in-client-leads`
- `immo-all-in-client-preferences`
- `immo-all-in-owner-leads`

For production delivery, set `formEndpoint` in `site-config.js` to a Make/n8n webhook, Formspree/Getform endpoint, or Supabase Edge Function. Every form sends JSON with:

- `record_type`
- form fields
- `preferred_language`
- `page_url`
- `user_agent`
- `created_at`

The recommended production flow is:

1. Website form submits JSON to webhook.
2. Webhook validates the request and sends an email notification to the team.
3. Webhook writes the record into Supabase/PostgreSQL using the schema in `supabase-schema.sql`.
4. Email service sends double opt-in / welcome / follow-up messages.

For the first low-cost launch, use Make. See `MAKE_SETUP.md`.

## Source check

The local Instagram archive from Downloads was extracted and reviewed. The current site uses the provided logo, founder portrait, profile wording, public post themes, story visuals, reel themes and the Vienna apartment material from that archive.

Legal and cost assumptions were checked against:

- oesterreich.gv.at, "Nebenkosten beim Wohnungs- und Grundstückskauf": Grunderwerbsteuer 3.5%, land register 1.1%, mortgage registration 1.2%, broker commission and notary/lawyer cost ranges. https://www.oesterreich.gv.at/de/themen/bauen_und_wohnen/wohnen/8/Seite.210150
- oesterreich.gv.at, "Allgemeines zum Ausländergrunderwerb": EU/EEA buyer status and third-country approval overview. https://www.oesterreich.gv.at/themen/bauen_und_wohnen/grundstueckskauf_und_grundbuch/grundstueckskauf/1/Seite.200041.html
- RTR, "Unerwünschte E-Mails": email advertising consent and withdrawal requirements. https://www.rtr.at/TKP/was_wir_tun/telekommunikation/konsumentenservice/meldestelle_rufnummernmissbrauch/spam-unerwuenschte_anrufe_und_nachrichten/unerwuenschte_e-mails.de.html

## Media source

Primary visual assets are copied from the owner-provided Instagram archive into `assets/instagram/`. The older Wikimedia images remain in `assets/` as unused fallback files.
