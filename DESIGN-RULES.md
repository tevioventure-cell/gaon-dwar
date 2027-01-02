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
- Desktop menu: plain text. On hover a twisted-thread frame appears around the word with its own small drawing on top (`chitra.py`: kalash, sun and moon, diya, samagri jar, peacocks at the door) in neel (indigo) and haldi; the open page keeps the same frame in sindoor (`folk.py`). No photos in the menu.
- Buttons change colour on hover: sindoor turns kesariya, light ones turn sindoor, light ones on dark turn haldi.
- Mother and daughter are shown as a Maithili drawing (`maabeti.py`), not by photo.
- Product photos sit in a kalawa (mauli) thread with one thin red line inside (`rekha.py`). No flowers, vines or corner motifs.
- One kalawa thread runs under the header and over the footer. No jhalar.
- Dividers are thin kalawa threads (`rekha*.svg`), never ruler-straight lines. Only the calendar grid keeps thin lines, for reading.
- Where no honest photo exists, draw the scene in Maithili style (`vrat.py`, `gaon.py`), not a stock photo.
- When a flower is needed, use the painted lotus (pink and white, red and yellow: `kamal.svg`, `kamal-patti.svg`), a few at a time. No small six-petal flowers on vines.
- Puja and deity pictures on cards carry a kalawa thread and a thin red line (`rekha-do.svg`), not faded edges. Hero photos still melt into the page.
- Do not write free, price or offer words on a product while no product shows a price.
- Muhurat section on the Acharya page (`muhurat.py`): one drawing and one WhatsApp link per occasion. Promise no fee, time or date there.
- A thread is never geometric: it bends, changes thickness, shows strands and stray fibres, and hangs a little between two beads. Neighbouring threads must not repeat the same bend.
- Month headings are hand-cut blocks with the thread along the foot (`maah-1..3.svg`).
- The thread stays thin and light: about 5px under the header, 3 to 4px elsewhere, under 2px in lists, in soft red, orange and haldi.
- SEO and AI answers (`seo.py`, run last): every page needs its own title with the Roman spelling people type, a description, a canonical, and structured data built only from text the page shows. New pages go into sitemap.xml and llms.txt by themselves.
- Product buttons in a row sit on one line.
- Every round photo (steps, grahas) has a kalawa tied round it with a small knot and two loose ends (`gola-1..4.svg`); the thread between beads hangs, never straight.
- New pages (rahu-kaal, gyan, holidays) follow the same rules: melting first section, photo beads for steps, kalawa frames on cards, thread lines in lists and tables. Long daily tables use soft row tint, no ruled lines.
- Articles in /gyan/ are in our own words, signed GaonDwar, and never say Acharya ji has checked them unless he has.
- Holidays are grouped by month in small type (6 months across on desktop, 2 on phone).
- Holidays: only from a notified government list. Do not print the order number or source line on the page (order numbers are kept in `chhutti.py`).
- No "coming soon" labels. Products are listed normally, with the WhatsApp question as the button.

## SEO and languages (2 January 2027)
- Every Hindi page has a real English page at `/en/<same path>/`. Both carry canonical, hreflang (hi, en, x-default = Hindi). The language button goes to the other page.
- Title up to about 65 characters with the words people type (Hindi, then English in brackets). Description up to 160.
- Every page has its own share picture in `assets/og/` (1200x630, white left side, photo on the right, logo, kalawa line).
- Every picture has width, height and alt. Photos stay under about 150 KB.
- Samagri lists are compact tick boxes with two buttons: send to family (WhatsApp) and print (one page, only the list). Kathas have the same two buttons.
- Kathas are retold in our own words. No copied text. Traditional texts only when they are old enough to be in the public domain.
- Dates and times come from our panchang. Fasting pages say who should ask a doctor first.
- Acharya ji's introduction speaks of 20 years of experience across puja, path, jaap, yagya and muhurat, not of one puja.

- Story rule: the brand story is the village home called Astha, three generations (Dadi, Priti, her daughter) and Acharya ji. The place name is an address, not the focus. The About page is called "हमारी कहानी" / "Our story".

- Never write free (मुफ़्त, निशुल्क, free) anywhere on the site. Say "उपलब्ध है" / "available".
