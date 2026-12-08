# Milta Accounting Services — landing page

A responsive landing page built with **React 19 + Vite**, animated with **Motion** and **Lenis**
smooth scrolling. Colours come from the Milta logo alone: its deep green and light green (with
soft tints of them) on white, with green-black text. No gradients anywhere, and no dark
backgrounds.

## Run it

```bash
npm install
npm run dev       # local dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build (the form is answered locally, nothing is emailed)
npm start         # the real server: the site from dist/ plus the form via Brevo → http://localhost:3000
```

## Content

Every word on the site is in `src/data/content.js`, copied word for word from the content document.

- **Placeholders:** text in `[square brackets]` is a placeholder from the document (for example
  `[add price]`, `[day of month]`). Placeholders show as plain text, so check for any `[` left in
  `content.js` before launch. Replace the whole bracketed text, brackets included.
- **Headings:** `*asterisks*` only switch words to the green italic style and `\n` breaks the line.
  Neither changes the wording.
## Things to connect before launch

| What | Where |
| --- | --- |
| Video (section 2) | `video.src` in `content.js`: a file path (put the file in `public/`) or a YouTube / Vimeo link |
| Business overview video (closing section) | `closing.video.src` in `content.js` |
| Estimate form (Brevo) | Connected: see **The estimate form and Brevo** below. Set the `.env` settings on the server and send one test enquiry |
| Pop-up form section and price value | Only on the thank-you page, which is not shown at the moment (see below). Still placeholders in the document |
| Social share image | `og:image` in `index.html` needs the full https:// address once deployed |

## The estimate form and Brevo

The form has the same fields, rules and messages as the main website's contact form, and every
answer is emailed to the Milta team through **Brevo** (template #11, the same recipients and
payload as the main website). The sender shows as "<visitor's name> (Landing Page)", and Reply
goes to the visitor.

The site runs on its own small **Node server** (`server/server.js`, Node 18+, nothing to
install). It serves the built site from `dist/` (compressed, with long caching for the
fingerprinted files) and answers the form at `POST /api/contact`. The Brevo key stays on the
server; the browser never sees it.

| Piece | File |
| --- | --- |
| Fields, choices and messages | `closing` in `src/data/content.js` |
| Checks in the browser and sending | `src/lib/submitEstimate.js` |
| Server: the site, checks again, then calls Brevo | `server/server.js` |
| **Private** settings (live Brevo API key) | `.env`: **ignored by git**; `.env.example` lists every setting |

**Deploying (a VPS, or a Node host such as Render, Railway or cPanel's "Setup Node.js App"):**

1. Copy the project to the server (without `node_modules`) and run `npm install` then
   `npm run build`.
2. Put the settings on the server: either copy `.env` there by hand (never through git), or
   enter the same values as the host's environment variables. The host's own variables win over
   `.env`.
3. Start it with `npm start`, and keep it running with the host's process manager (for example
   `pm2 start server/server.js --name milta-landing` on a VPS). It listens on `PORT`
   (default 3000).
4. Behind nginx, Apache or a hosting platform, set `TRUST_PROXY=true`. Otherwise the "5 messages
   per 15 minutes" limit counts every visitor as one.
5. Send one test enquiry from the live page and check that it arrives.

If no email arrives, the server's log has a line starting "Brevo contact email send error". The
usual cause is Brevo refusing the server's IP address: add it under Brevo, Security, Authorised IPs.

**Locally**, `npm run dev` and `npm run preview` answer the form themselves: the answers are
printed in the terminal and nothing is emailed. Run `CONTACT_STUB=fail npm run dev` to see the
failure message. `npm run build` followed by `npm start` runs the real server, and with `.env`
filled in, **it sends real emails** to the team.

Spam protection: 5 messages per 15 minutes per visitor, plus a hidden field that people never
see. A bot that fills it is told "sent", and nothing is emailed.

## Page structure

Each section has its own look:

1. **Hero**: headline, subheadline and button at left; at right a team photo in an arch frame
   (revealed upward on load) on a plain pale-green disc, a round bookkeeping inset photo, and the
   savings line on a deep-green card over the photo's corner (the figure counts up). The highlights
   line sits on a pale-green capsule below, exactly as written, each phrase led by an icon in a
   small white circle (person, clock, shield); on phones the three stack in a column
2. **Video**: a viewfinder frame that tilts flat as it scrolls into view
3. **Problem → Solution**: a clean two-column table on a white card, on the pale-green band; each
   problem is struck through, an arrow points to the fix, and its tick settles in
4. **Our Services**: three plain cards (white, pale green, light-green tint) that pin and stack as
   you scroll, then the call to action
5. **How It Works**: the heading centred over one white board on a pale-green panel. Three tabs
   head three columns, each a simple timeline; the chosen column is tinted and its markers light up
   one by one. On desktop all three show; on tablets and phones the tabs switch which column is shown
6. **Pricing**: one rate sheet divided by hairlines. Bookkeeping, the service with a published
   rate, has the tall pale-green panel on the left with $12 set large; Catch-Up and Payroll (with
   its rate table) stack on the right; the note sits under the sheet. On tablets and phones the
   three panels stack in one column
7. **Why Work With Us** and 8. **Data Security**: on a pale-green panel, at left the title, then a
   white Data Security card (a shield that draws itself on, the title and text) and the "Get a Free
   Estimate" button; at right the four reasons as staggered white cards in two columns (the left
   column set lower). One card is filled deep green with a light-green arrow, and the fill glides to
   whichever card is pointed at or tapped. On tablets the cards sit below the text; on phones in
   one column
9. **FAQ**: a large title pinned at left, the questions at right; the open one sits on a soft
   pale-green panel
10. **Closing section**: a pale-green panel with the headline centred over one wide white form card
    with underlined fields: first name, last name and company; contact number and email; how they
    found us and the service (two drop-downs); then the requirement. A field's line turns deep green
    from the left when you type in it; a field that needs fixing turns red and says why. The video
    goes under the card once added
11. **Footer**: the one dark (contrast) panel, in the deepest logo green, with the logo in white and
    light-green accents: the logo with a line about Milta, the India and USA offices (address and phone),
    the email address and the LinkedIn, Facebook, Instagram and YouTube links, as on the main
    website (`footer` in `content.js`). Four columns on computers, two on tablets, one on phones

**After the form is sent** the visitor stays on the page and a small pop-up appears over it: a
tick, "Thank you, we have your request" and "We will reply to you soon." (`thankYou.popup`
in `content.js`). It closes with its × button, Escape, or a click outside it
(`src/components/Closing/SentPopup.jsx`). The form is cleared behind it.

The full **thank-you page** (`src/components/ThankYou/`, with the meeting pop-up and the
price-value note) is kept but not shown. To bring it back, render it again in `src/App.jsx` and
call `goToThankYou()` from `src/lib/route.js` after sending, instead of opening the pop-up.
Without its own address there is no `#thank-you` URL to count conversions with: if Google Ads
or Analytics needs one, fire a conversion event when the pop-up opens instead.

Across the whole site (kept clean and professional: no ornamental lines, rings or patterns):

- **Header**: a full-width white bar with the logo at left and the page links and "Get a Free
  Estimate" button grouped at right. Once you scroll it gets a little shorter with a soft shadow,
  hides while you scroll down and comes back when you scroll up. A pale-green pill marks the
  section you are reading. On tablets and phones the links move into a fold-out menu.
- **Buttons**: deep-green pills with a light-green arrow badge. On hover (or keyboard focus) a
  light-green fill grows out of the badge until it fills the button, the label rolls up letter by
  letter, and the badge turns deep green while its arrow flies out and a fresh one slides in. They
  lift slightly on hover and press in when clicked. The hero button gives a soft pulse to draw the
  eye (it stops on hover). The arrow is `src/components/ui/BtnArrow.jsx` and the rolling label
  `src/components/ui/BtnLabel.jsx` (screen readers hear the text once).
- **No loading screen and the normal pointer**: the page opens straight onto the hero, which plays
  its short entrance as it loads, and the mouse pointer is the browser's own.
- **Back to top**: a round button appears after you scroll down; its ring fills as you scroll. It
  steps aside while the form card or the footer passes under its corner, so it never covers a
  field or a link (`src/components/BackToTop/`).
- **Hover details**: problem rows tint lightly, service ticks fill, pricing icons turn green, FAQ
  buttons fill light green.

## Other files

| What | Where |
| --- | --- |
| Colours, fonts, spacing, buttons | `src/styles/global.css` (`:root` variables) |
| Logo | `src/assets/milta-logo.png` (shown by `src/components/ui/Logo.jsx`) |
| Hero photos | `src/assets/hero/`: `team-960.webp` and `team-600.webp` (the arch photo, 4:5) and `books-360.webp` (the round inset, square). To use your own, replace these files keeping the same names and shapes |
| Favicon | `public/favicon.ico` |
| Section order | `src/App.jsx` |

## Notes

- Fonts load from Google Fonts in `index.html`: **Instrument Serif** for headings and large
  figures, **Instrument Sans** for text, buttons and small capital labels.
- Colours (the `:root` variables in `src/styles/global.css`) are the logo greens only: deep green
  `--green-800` #2c701b for buttons and accents, leaf green `--green-500` #609747 for fine rules,
  light green `--green-300` #a6d98a for badges, highlights and the button bloom, and tints
  `--green-100`/`--green-50` for panels, all on white. The footer alone is dark: `--green-950`
  #0f2a0b, the deepest shade of the logo green. The deep green is the one primary colour;
  the other two are kept for small accents.
- If a visitor has "reduce motion" turned on, smooth scrolling is off and
  animations are minimal.
- Hero photos are from Unsplash under the Unsplash License (free for commercial use, no credit
  required): `photo-1600880292203-757bb62b4baf` (team) and `photo-1554224155-6726b3ff858f`
  (tax forms and calculator). A photo of your own team will feel more authentic when you have one.
