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
| Social share image | `og:image` in `index.html` needs the full https:// address once deployed |

## The estimate form and Brevo

The form has the same fields, rules and messages as the main website's contact form, and every
answer is emailed to the Milta team through **Brevo** (template #11, the same recipients and
payload as the main website). The sender shows as "<visitor's name> (Landing Page)", and Reply
goes to the visitor.

**See Your Price Structure** (in "Your Industry. Your Fixed Price." and in For CPA and
Accounting Firms) asks for an email address before it shows the price. The popup opens on a short form: a "50–60% Cost Savings" tag, the
heading "Save 50–60% on Accounting Costs. Get the Same Quality of Service.", a line of text,
"Enter your business email to unlock our transparent pricing.", one Business Email Address
field with a hint below it, the "Unlock My Pricing" button and a closing note. The address is
checked like the estimate form's, then sent with what the visitor was looking at (the industry
chosen, or "CPA and Accounting Firms: <partner plan>"), and only once it has been delivered
does the popup show the price: the industry and $499, or the partner plan and $12 per hour. If sending fails, the visitor stays on the form
and sees why. Each section asks once a visit (until the browser tab is closed), on its own: after an email
in the industry price picker every industry's popup opens straight on its price, and after one
in For CPA and Accounting Firms the rate shows in the partner plan; an email in one section
does not open the other's price. The request goes to the same people as an
enquiry; the sender shows as "Price Structure Request (Landing Page)" and Reply goes to the
visitor. It has its own Brevo template once `BREVO_PRICE_TEMPLATE_ID` is set (in `.env`, and
on Vercel in its Environment Variables): the template can show `{{ params.email }}` and
`{{ params.industry }}`, and its code (with the subject line) is in
`email-templates/price-structure-request.html`, ready to paste into Brevo. Until then it uses template #11, like an enquiry: the service line
reads "Price structure: <industry>", the message says what was asked for, and the name,
company and phone lines are empty. Its words are `priceForm` in `content.js`; the popup is
`src/components/PriceGate/`, and which sections have been opened is kept in
`src/lib/priceUnlock.js`.

The site runs on its own small **Node server** (`server/server.js`, Node 18+, nothing to
install). It serves the built site from `dist/` (compressed, with long caching for the
fingerprinted files) and answers the form at `POST /api/contact`. The Brevo key stays on the
server; the browser never sees it.

| Piece | File |
| --- | --- |
| Fields, choices and messages | `closing` in `src/data/content.js` |
| Checks in the browser and sending (the estimate form and the price structure request) | `src/lib/submitEstimate.js` |
| The forms' handler: checks again, spam limit, then calls Brevo | `server/contact.js` (shared by the two below) |
| Node server: the site and `/api/contact` | `server/server.js` |
| On **Vercel**: `/api/contact` as a Vercel Function | `api/contact.js` |
| **Private** settings (live Brevo API key) | `.env`: **ignored by git**; `.env.example` lists every setting |

**Deploying on Vercel** (the site is at milta-landing-page.vercel.app): Vercel builds the site
from GitHub and serves `dist/` itself, and runs `api/contact.js` as the form's endpoint. The
Node server is not used there. Once, in Vercel:

1. Project, Settings, **Environment Variables**: add `BREVO_API_KEY` (the live key) and
   `BREVO_CONTACT_TO_EMAILS` (who receives the enquiries, separated by commas), for
   Production. `BREVO_SENDER_EMAIL`, `BREVO_CONTACT_TEMPLATE_ID`, `BREVO_CONTACT_TO_NAME` and
   `BREVO_PRICE_TEMPLATE_ID` are optional (defaults: info@miltafs.com, 11, Team, and the
   contact template). The key goes only here, never into git.
2. **Redeploy** (Deployments, the latest one, Redeploy): new variables apply only to new
   deployments.
3. Send one test enquiry from the live page and check that it arrives.

If it does not arrive, the browser console (F12) shows a line "Estimate form not sent: 500"
followed by a reason: `settings-missing: …` (those variables are not set, or not redeployed
since), `brevo-ip-not-authorised`, `brevo-key-rejected`, `brevo-sender-not-verified`,
`brevo-template-problem`, `brevo-no-answer` or `brevo-unreachable`. The deployment's **Logs** in
Vercel have the full line, starting "Brevo contact email send error". "unrecognised IP address" means Brevo's Authorised IPs list is on; Vercel's
addresses change, so the list has to be turned off (Brevo, Security, Authorised IPs) for the
form to send from Vercel. "BREVO_API_KEY or BREVO_CONTACT_TO_EMAILS is not set" means step 1 or 2
is missing.

**Deploying on a VPS, or a Node host such as Render, Railway or cPanel's "Setup Node.js App":**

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

- **Running line** (a sticky bar above the header, on every page): "Save Up to **50-60%** on Your Outsourcing
  Costs — Without Reducing Service Quality or Scope." scrolls slowly from right to left on a slim
  strip in the logo's deep green, the figure in light green. It pauses while the pointer is over
  it and stands still for visitors who turn off motion. The text is `hero.savings` in
  `content.js` (`src/components/Ticker/`). It stays at the top of the
  screen while the page scrolls; the header bar below it hides on scroll down and comes back on
  scroll up. The page offsets for both are `--ticker-h` and `--nav-h` in `global.css`

1. **Hero banner**: at left on white, the headline in the site's heading style (Instrument Serif,
   with "From One Team" in the green italic accent, as on every section title), then the short
   text, the three highlights and the button. At right the accounting photo (an accountant
   reviewing a chart on a tablet, with reports and a calculator) in black and white runs to the
   screen edge, its left side cut into a chevron with a deep-green band along it (revealed with a
   wipe from the right). On phones the photo follows the text at full width with a slanted top
   edge. The savings line is not in the banner; it runs in the strip above the header. The three highlights sit in the banner, under the short text and
   above the button, exactly as written, each phrase led by an icon in a small pale-green circle
   (person, clock, shield); on phones the three stack in a column.
   Right after the banner, the **figures row**: 10+ Years Of Success, 100+ Happy Clients,
   1,000+ Completed Projects and 10+ Software Used, on a rounded pale-green panel (one shade
   stronger than the section below, `--green-100`), each figure in the display serif in
   deep green counting up from zero as it comes into view, its label below. Four across on
   computers, two by two on tablets and phones (`stats` in `content.js`; `src/components/Stats/`)
2. **Video**: a viewfinder frame that tilts flat as it scrolls into view
3. **Problem → Solution**: a clean two-column table on a white card, on the pale-green band; each
   problem is struck through, an arrow points to the fix, and its tick settles in
4. **Our Services**: three plain cards (white, pale green, light-green tint) that pin and stack as
   you scroll, then the call to action
5. **How It Works**: the heading centred over one white board on a pale-green panel. Three tabs
   head three columns, each a simple timeline; the chosen column is tinted and its markers light up
   one by one. On desktop all three show; on tablets and phones the tabs switch which column is shown
   After the industry price picker, **For CPA and Accounting Firms**, set like it on a pale-green
   panel, word for word from the content document: the heading, then one white board. At left
   "What do you need help with?" (four tiles, two by two; the chosen one is outlined in deep green
   and its circle ticks) and the Client accounts box (a number, starting at 10, with − and +
   either side; it can also be typed in). At right, on pale green in the same board, the partner
   plan they add up to ("Your partner plan: Payroll preparation for 26 clients"), changing as soon
   as a choice does, then the rate, the review line and two actions. The rate ($12 per hour) shows
   once the visitor has sent their email: until then a "See Your Price Structure" button opens
   the same email popup as the industry price picker, and the rate is nowhere on the page (the
   line under the heading ends without "$12 per hour.", and the FAQ answer about firms leaves
   the rate out: `locked` on that FAQ item). Once it is open, all three show it. On tablets and phones
   the plan sits right under the choices, and on phones the tiles become rows. "Get My
   Partner Estimate" goes to the estimate form with the plan written
   in "Your requirement" (only when the visitor has not written there) and CPA Services chosen;
   "Talk to My Account Manager" calls the US office. Below, two white panels: what we do for firms
   (ticks) and how it works (plain markers, no numbers), one under the other on phones
   (`cpaFirms` in `content.js`; `src/components/CpaFirms/`)
6. **Why Work With Us** and 7. **Data Security**: on a pale-green panel, at left the title, the
   Data Security card and the "Start Free Trial Task" button; at right the four reasons as
   staggered white cards in two columns (the left column set lower). Data Security is set like the
   four (the same size, pale-green icon tile and lettering; its shield draws itself on). One card
   is filled deep green with a light-green arrow, and the fill glides to whichever of the five is
   pointed at or tapped. On tablets the cards sit below the text; on phones in
   one column
8. **FAQ**: a large title pinned at left, the questions at right; the open one sits on a soft
   pale-green panel
9. **Closing section**: a pale-green panel with the headline centred over one wide white form card
    with underlined fields: first name, last name and company; contact number and email; how they
    found us and the service (two drop-downs); then the requirement. A field's line turns deep green
    from the left when you type in it; a field that needs fixing turns red and says why. The video
    goes under the card once added
10. **Footer**: the one dark (contrast) panel, in the deepest logo green, with the logo in white and
    light-green accents: the logo with a line about Milta, the India and USA offices (address and phone),
    the email address and the LinkedIn, Facebook, Instagram and YouTube links, as on the main
    website (`footer` in `content.js`). Four columns on computers, two on tablets, one on phones.
    Below them, on a row of their own, the **Terms of Service** link at the left end and the
    **Privacy Policy** link at the right end

**Legal pages**: the Terms of Service and the Privacy Policy, with the main website's text word
for word (`legal` in `content.js`; `src/components/Legal/`). Each has its own address,
`#terms-of-service` and `#privacy-policy` (for example `https://your-site/#privacy-policy`), so
they can be linked to from ads, emails or the main website. A page shows the title and opening
text, the sections in one narrow column, then the closing lines on a pale-green panel with the
"Start Free Trial Task" button, which goes back to the form. The page has the same header and
footer as the landing page: the header's links and button open the landing page at their section
(the logo and "Back to home" lead to the top); the footer marks the page that is open, and the
browser tab title follows the page

**After the form is sent** the **Thank-You Page** opens (`src/components/ThankYou/`): a tick
in a pale-green circle, "Thank you, we have your request." and "Our team will be in touch with
you shortly to discuss your requirements." (`thankYou` in `content.js`), then a "Back to home"
button. The header shows only the logo, and the footer stays. The page has its own address,
`#thank-you`, so Google Ads or Analytics can count a conversion when it opens. If sending fails,
the visitor stays on the form and sees the error message instead.

Across the whole site (kept clean and professional: no ornamental lines, rings or patterns):

- **Header**: a full-width white bar with the logo at left and the page links and "Get a Free
  Estimate" button grouped at right. Once you scroll it gets a little shorter with a soft shadow,
  hides while you scroll down and comes back when you scroll up. A pale-green pill marks the
  section you are reading. The Pricing link goes to the industry price picker. On tablets and
  phones the links move into a fold-out menu.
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
- **Hover details**: problem rows tint lightly, service ticks fill, FAQ
  buttons fill light green.

## Other files

| What | Where |
| --- | --- |
| Colours, fonts, spacing, buttons | `src/styles/global.css` (`:root` variables) |
| Logo | `src/assets/milta-logo.png` (shown by `src/components/ui/Logo.jsx`) |
| Hero photo | `src/assets/hero/`: `banner-960.webp` and `banner-600.webp` (portrait, 4:5; shown in black and white by the `filter` on `.hero__photo img` in `Hero.css`). To use your own, replace these files keeping the same names and shape |
| Favicon | `public/favicon.ico` |
| Section order | `src/App.jsx` |

## Notes

- Tracking tags are in `index.html`. In the head: **Google Tag Manager** (container
  `GTM-KKDHN69C`, Google's standard snippet, with its `<noscript>` part at the top of the body),
  then the **Google tag** for Google Ads (`AW-18613351355`), then the **Page view conversion**
  (`AW-18613351355/7_UOCJvT08cdELvnxKtF`, value 100 USD). The conversion is sent once each
  time the page is opened, including on a computer running the site locally; moving to the
  thank-you or legal pages does not open the page again, so it is not sent again. If the Tag
  Manager container also has a Google Ads conversion tag for the same label, remove one of the
  two, or the conversion will be counted twice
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
- The banner photo is from Unsplash under the Unsplash License (free for commercial use, no
  credit required): `photo-1628348068343-c6a848d2b6dd` (an accountant reviewing a chart on a
  tablet), cropped to 4:5. A photo of your own team will feel more authentic when you have one.
