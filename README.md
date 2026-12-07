# Milta Accounting Services — landing page

A responsive landing page built with **React 19 + Vite**, animated with **Motion** and **Lenis**
smooth scrolling. Light "Forest & Champagne" theme: the deep greens from the Milta logo on warm
ivory, with champagne panels and fine gold rules and accents. No gradients anywhere, and no dark
backgrounds.

## Run it

```bash
npm install
npm run dev       # local dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build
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
| Estimate form submissions | `src/lib/submitEstimate.js`. **Not connected yet: nothing is sent**, the visitor only moves on to the thank-you page |
| Pop-up form section and price value (thank-you page) | `src/components/ThankYou/MeetingPopup.jsx`, still a placeholder in the document |
| Privacy policy link | `footer.privacy.href` in `content.js` |
| Social share image | `og:image` in `index.html` needs the full https:// address once deployed |

## Page structure

Each section has its own look:

1. **Hero**: headline, subheadline and button at left; at right a team photo in an arch frame
   (revealed upward on load), a round bookkeeping inset photo, and the savings line on a champagne card
   over the photo's corner (the figure counts up); the highlights line sits in a ruled strip
   below, exactly as written (the dots are tinted gold); a soft champagne halo sits behind the photo
2. **Video**: a viewfinder frame that tilts flat as it scrolls into view
3. **Problem → Solution**: a ledger on a stack of paper sheets (the only section on the pale-green
   band); each problem is struck through and its solution entered in the shaded column
4. **Our Services**: three framed cards (a hairline mat inside each edge) that pin and stack as you
   scroll, then the call to action
5. **How It Works**: a drafting table on dotted grid paper, with the heading centred. Three tabs
   head three columns, each a dotted timeline, and the chosen column lifts out in white. On
   desktop all three show; on tablets and phones the tabs switch which column is shown
6. **Pricing**: one rate sheet divided by hairlines. Bookkeeping, the service with a published
   rate, has the tall champagne panel on the left with $12 set large; Catch-Up and Payroll (with
   its rate table) stack on the right; the note sits under the sheet. On tablets and phones the
   three panels stack in one column
7. **Why Work With Us**: an orbit around 8. **Data Security**. Data Security is a large round seal
   in the middle (a turning ring of ticks, a champagne band, a white disc with the shield drawn on),
   and the four points sit two on each side, each joined to the seal by a fine line that turns
   solid green when pointed at, over faint rings that ripple out. On tablets the points sit in
   two columns above the seal; on phones in one column, with the seal as a rounded panel
9. **FAQ**: an oversized title pinned at left, the questions at right; the open one sits on a
   soft green leaf
10. **Closing section**: a champagne panel with the headline centred over one wide form card with
    underlined fields (name, email and phone on one row, the request below); the video goes under
    the card once added
11. **Footer**: logo and privacy policy link

The **thank-you page** opens at `#thank-you` after the form is sent, so it has its own URL for
conversion tracking. It reads exactly as the document; the "[Pop-up Form Section]" placeholder in
its sentence is the link that opens the pop-up, and the price-value note sits on the line below.

Across the whole site:

- **Buttons**: on hover a champagne fill sweeps across and the arrow slides out and back in; they press
  in slightly when clicked. The hero button gives a soft pulse to draw the eye (it stops on hover).
  The arrow is `src/components/ui/BtnArrow.jsx`.
- **Cursor**: on computers with a mouse, a green dot with a trailing ring replaces the pointer. The
  ring grows over links and buttons and steps aside in form fields so the text caret shows
  (`src/components/Cursor/`). Phones and tablets keep their normal touch behaviour.
- **Menu**: a dot marks the section you are reading, in the top bar on computers and in the
  fold-out menu on tablets and phones.
- **Back to top**: a round button appears after you scroll down; its ring fills as you scroll
  (`src/components/BackToTop/`).
- **Hover details**: problem rows get a margin bar, service and pricing icons turn green.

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
- Main colours (the `:root` variables in `src/styles/global.css`): logo greens, ivory background
  `--bg` #f9f7f1, champagne `--champagne` #ecdfc2 (large panels use `--champagne-100` #f3ead7) and
  gold `--gold` #b8934f for rules and accents.
- If a visitor has "reduce motion" turned on, smooth scrolling and the custom cursor are off and
  animations are minimal.
- Hero photos are from Unsplash under the Unsplash License (free for commercial use, no credit
  required): `photo-1600880292203-757bb62b4baf` (team) and `photo-1554224155-6726b3ff858f`
  (tax forms and calculator). A photo of your own team will feel more authentic when you have one.
