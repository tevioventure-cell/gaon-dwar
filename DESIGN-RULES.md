# GaonDwar website: design rules

Applies to every page of gaondwar.in, and to every new page.

## Feel
- Spiritual and calm. Every page should look like one family (reference pages: /about/ and /acharya-vijaybaruaji/).
- The first screen shows heading, one or two lines of text and the main action together with the photo. Never a photo alone.

## Photos
- The photo melts into the background colour behind the text (CSS mask fade). No photo sitting in a hard box at the top of a page.
- Every photo must match its subject: panchang shows a calendar, puja pages show the deity or ritual.
- Temple, Ganga, diya, lotus, village, puja items. Warm or saffron-lit photos.
- Stock village photos carry the small line "गाँव की प्रतीकात्मक तस्वीरें". Real photos of Chandanpur replace them when available.
- Products are shown whole, not cropped.

## Colours
- Sindoor maroon #7A1E1A (headings, main buttons), deep maroon #571310 (footer)
- Kesariya #C4510C (step numbers), saffron morning #FFE7B8 to #FFD08A (first section)
- Haldi #F9CF70 and #EACF98, chandan #FCF3E1 (quiet sections), white
- No black or grey blocks. Dark maroon only for mantras, the evening aarti header, one story band and the footer.
- Kalawa line (sindoor and haldi, 5px) under the header and above the footer.

## Type and text
- Headings: Tiro Devanagari Hindi. Body: Mukta.
- No small label above a heading. No arrows in links.
- Hindi first, English through the language button. Mantras and aartis are never translated in place.

## Buttons
- One clean style: 8px corners, solid maroon; white with a grey outline for the second action. No bell-shaped buttons.
- WhatsApp logo instead of the word where possible.

## Page order
1. Melting first section  2. White section  3. Chandan section with steps  4. Sindoor band for the mantra
5. Samagri with product links  6. What to ask, with the WhatsApp button  7. Related pujas as photo cards  8. Compact footer

## Lists and steps
- Show a process as round real photos (not drawn icons) on the kalawa thread, grouped in a few parts, one short line each (see "हर पूजा का सामान्य क्रम").
- Keep long lists compact: small cards, one line per item, details open on tap (see the festival calendar).

## Layout
- Phone: 16px sides, small type, bottom tab bar, works down to 320px wide.
- Panchang: day details and the month fit on one laptop screen, down to the share and print buttons.
- Aarti page: same layout as the panchang. Slim header, deity tabs with photos, one aarti at a time on one screen.
- Photo credit: one tiny line in the footer (the Wellcome Collection licence requires it).

## Facts
- No claim without a source. Anything Acharya ji has not checked is described as the usual practice.
- Mrityunjay jaap: always say it is a prayer, not a replacement for treatment.

- Photos never have sharp edges: cards get round corners with edges that dissolve into the page (soft.css); large photos melt into the background.
- WhatsApp buttons show the logo and a short label, never the number.

## Added 1 Jan 2027
- Puja steps: always photo beads on a kalawa thread (`ol.steps.kdhaga`), on every puja page.
- Products: our own real photos on cloth. No drawn or computer-made 3D niches behind products.
- An aala (niche) is allowed only as Maithili (Madhubani) painting or mandala art: `aala.webp`, drawn by `aala.py`.
- Where "GaonDwar" stands in a heading, show the real logo in the painted plaque (`.gdl`).
- Sections melt into each other: no hard lines. No idle space: section padding 34 to 46px on desktop, photos cropped to what matters.
- Navagraha: nine-square mandal order, Surya in the centre, east at the top, with mantra and samidha in each square.
- Desktop menu: plain text. On hover a frame of hand-drawn lines appears around the word with its own small drawing on top (`chitra.py`: kalash, sun and moon, diya, samagri jar, peacocks at the door) in neel (indigo) and haldi; the open page keeps the same frame in sindoor (`folk.py`). No photos in the menu.
- Buttons change colour on hover: sindoor turns kesariya, light ones turn sindoor, light ones on dark turn haldi.
- Mother and daughter are shown as a Maithili drawing (`maabeti.py`), not by photo.
- Product photos sit in three hand-drawn lines (thick dark, red, thin dark). No flowers, vines or corner motifs (`rekha.py`).
- The same three hand-drawn lines run under the header and over the footer. No jhalar.
- Dividers are hand-drawn lines (`rekha*.svg`), never ruler-straight ones. Only the calendar grid keeps thin lines, for reading.
- Where no honest photo exists, draw the scene in Maithili style (`vrat.py`, `gaon.py`), not a stock photo.
- When a flower is needed, use the painted lotus (pink and white, red and yellow: `kamal.svg`, `kamal-patti.svg`), a few at a time. No small six-petal flowers on vines.
