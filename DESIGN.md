---
name: Zubair Farooqi — The Collection
description: A Nordic design-house catalogue where each live client website is a numbered object on its own full-bleed, softly muted colour set.
colors:
  clay: "#B5877A"
  sage: "#97A38F"
  teal: "#809A97"
  slate: "#8A96A8"
  oat: "#CDBA97"
  mushroom: "#A6979E"
  paper: "#E9E6E0"
  ink: "#1A1917"
  ink-2: "#4A4743"
  night: "#2A2826"
  line: "rgba(26,25,23,.16)"
  bezel: "#0C0C0C"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(46px, 6.6vw, 96px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.045em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 84px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.045em"
    fontVariation: "'wdth' 112"
  numeral:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(96px, 11vw, 170px)"
    fontWeight: 200
    lineHeight: 0.8
    letterSpacing: "-0.05em"
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 110"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 550
    lineHeight: 1.1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 110"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.35vw, 20px)"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 72"
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 650
    lineHeight: 1
rounded:
  focus: "4px"
  glass: "10px"
  screen: "18px"
  phone-glass: "24px"
  phone: "30px"
  pill: "999px"
spacing:
  gutter: "24px"
  page: "clamp(20px, 4vw, 64px)"
  section: "clamp(96px, 12vw, 170px)"
  max-width: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 10px 0 26px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 10px 0 26px"
  button-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 6px 0 18px"
  button-whatsapp:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 20px 0 15px"
  price-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 11px"
  spec-chip:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 13px"
  screen-object:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.screen}"
    padding: "9px"
  phone-object:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.phone}"
    padding: "6px"
  price-card-hot:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ink}"
    padding: "34px 32px 36px"
  step-key:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ink}"
    padding: "28px 28px 34px"
---

> **Direction changed on 2026-12-14: "Cinematic dark".** Where this note and the older sections below disagree, this note wins.
>
> - **Ground:** near-black `#0A0A0B` (surfaces `#111113`, `#18181B`), text `#F2EFEA` (secondary at 64%, tertiary at 40%), hairlines at 12–22% of the text colour, plus a quiet film-grain overlay.
> - **Accent:** one warm peach, `#E7B19D`. It's used for the offer strip, the key process step, price dots and the "Most chosen" tag. The six muted set colours (clay, sage, teal, slate, oat, mushroom) are now only per-project glows, swatch dots and numerals.
> - **Type:** Archivo only. The hero is uppercase at width 125 and weight 600, with one outlined word ("BE") and a pill of cycling client screens inside the headline.
> - **No device mockups.** Client sites appear as raw screen recordings (`media/screens`, `media/mobile`) in rounded frames, never inside laptops or phones.
> - **Structure:** hero → client-name marquee → showreel (Velvet Crumbs grows from card to near-full view on scroll) → project list with a cursor-following preview → six stacking project cards (desktop) → offer → services → process → prices → FAQ → closing with a giant fading wordmark.
> - **Motion:** handled by Motion (motion.dev, plain-JS build from a CDN, v15.0.2). It runs the scroll scaling, card stacking, reveals, cursor preview and spring buttons. Without Motion the page is static and fully visible. Under reduced motion everything stops.


# Design System: Zubair Farooqi — The Collection

## Overview

**Creative North Star: "The Design House Catalogue"**

The portfolio is a Nordic design-house catalogue called The Collection. Each live client website is a numbered object, a real screen recording inside a dark device, photographed on its own full-bleed colour set. The sets are muted, chalky studio colours ("Stone & muted": clay, sage, teal, slate, oat, mushroom), the way a furniture house photographs against painted plaster rather than bright paper. Warm stone paper and warm near-black ink carry everything between the sets: the index, services, process, prices and questions read like the spec pages of a catalogue, with hairline rules, tabular numerals and price tags in place of cards.

One variable face, Archivo, does all the talking through its width and weight axes. The voice is quiet and expensive: a medium-weight, moderately expanded display, and giant catalogue numerals drawn in a hairline-thin 200 weight, so size carries the scale and weight stays light. Narrow uppercase spec lines give the captions their precision. The density is low and confident: one object per viewport, generous paper sections, a 12-column grid with a 24px gutter. On desktop the plates stack like turning catalogue pages, each colour set sliding over the last while its object rises onto the set.

The system is light, warm-neutral and softly coloured on purpose. It is the opposite of the client sites it shows (dark backgrounds, serif type, gold accents), so the portfolio never looks like one of its own projects. Its one dark room, the closing plate, is a warm charcoal set with paper text and sans type, never gold.

**Key Characteristics:**
- Full-bleed muted colour sets, one per object, separated by warm stone paper spec pages.
- Ink text on every colour set; paper text only on the charcoal closing plate.
- One variable family (Archivo): moderately expanded display at 500, thin 200 numerals, normal body, narrow uppercase spec.
- Giant thin tabular numerals (01–07) as the catalogue's indexing device.
- Hairline rules and an ink top rule replace cards; lists, rows, steps and prices are all ruled.
- Device objects carry the only real shadows: soft, long and warm-tinted, as if lit in a studio.
- Ink pill buttons with paper text and a paper arrow disc; one action everywhere: message for a free mockup.
- Exponential ease-out rises, one orchestrated moment per plate.

## Colors

Warm stone paper and ink, punctuated by six muted studio sets and one warm charcoal closing room. Every set is pale enough to carry ink text at 5.6:1 or better.

### Primary
- **Clay Set** (#B5877A): The signature. Cover plate (No. 01, Velvet Crumbs), the "Most chosen" Business price column, the Day 1 "Free mockup" step and the browser theme colour. It marks the offer the visitor should take. Ink text on clay is 5.6:1.

### Secondary
The studio sets. Each is the full-bleed background of exactly one object plate and its swatch dot in the index list, always with ink text.
- **Sage Set** (#97A38F): No. 02, Kulma Café.
- **Teal Set** (#809A97): No. 03, Café Anh.
- **Slate Set** (#8A96A8): No. 04, Athic.
- **Oat Set** (#CDBA97): No. 05, HallureDrop. The lightest set.
- **Mushroom Set** (#A6979E): No. 06, Almo'min.

### Tertiary
- **Night** (#2A2826): The closing plate, No. 07, "Your business here", with the giant wordmark and footer. The only set with paper text (11.8:1); its selection inverts to paper with ink.

### Neutral
- **Stone Paper** (#E9E6E0): Page background, the index band, all paper sections, button text and arrow discs on ink, text on the night plate, the light button ground.
- **Ink** (#1A1917): Text on paper and on every colour set, primary buttons, the price tag, the 1.5px top rule of every ruled list, the open state of FAQ toggles, text selection, the scrollbar thumb.
- **Graphite** (#4A4743): Secondary text on paper: leads beside section heads, descriptions, categories, FAQ answers (7.4:1 on paper).
- **Hairline** (rgba(26,25,23,.16)): Row dividers, step and price column dividers, the fixed bar's bottom border, FAQ toggle outline.
- **Bezel** (#0C0C0C): Device frames for the screen and phone objects.

### Named Rules
**The One Set, One Object Rule.** Every colour set belongs to exactly one object. A set colour appears as a full-bleed plate, that object's swatch dot, and a 10% tint on its index-row hover; nowhere else. Clay is the single exception because it also marks the offer (Business price, Day 1 step).

**The Sets Are Rooms, Paper Is the Page Rule.** Set colours fill whole viewports or whole ruled columns; they are never used as small accents, borders or text on paper. Paper sections use ink, graphite and hairline only, plus clay for the one highlighted step and price.

**The Ink On Every Set Rule.** Sets are muted and mid-light so one text colour works everywhere: ink on all six, at no less than 5.6:1. A new set must clear that bar with ink; only the night plate takes paper text.

## Typography

**Display Font:** Archivo (variable, weight 100–900, width 62–125%, self-hosted woff2) with system-ui, sans-serif fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** Archivo at narrow width (72), uppercase

**Character:** One grotesque family held at light weights. Medium, moderately expanded display and hairline-thin numerals give the catalogue a calm, premium voice; plain width for reading; condensed and spaced for specifications.

### Hierarchy
- **Display** (500, width 112, clamp(46px, 6.6vw, 96px), line-height 0.98, -0.045em, balanced wrap): The cover headline; plate names use the same voice at clamp(38px, 4.2vw, 64px); the closing headline at clamp(44px, 5.6vw, 88px).
- **Headline** (500, width 112, clamp(40px, 5.4vw, 84px), 0.98): Section heads on paper.
- **Numeral** (200, width 110, line-height 0.8, -0.05em, tabular lining figures): Catalogue numbers and prices. Cover 01 at clamp(120px, 15vw, 230px), plate numbers at clamp(96px, 11vw, 170px), prices at clamp(64px, 6vw, 96px), step days at clamp(44px, 4.4vw, 68px) with -0.04em, the reserved 07 at clamp(80px, 9vw, 140px). Numerals bleed slightly off their left edge (-0.05em).
- **Title** (500–600, width 104–110, 22–36px, line-height 1.1, -0.015 to -0.03em): Project caption names at 550/26px; index names and service rows at 500 (clamp(22px, 2.2vw, 32px) and clamp(24px, 2.4vw, 36px)); step and price names at 600, width 108, 22–24px; FAQ questions at 500, width 104, clamp(19px, 1.6vw, 23px).
- **Body** (400, width 100, 17px / 16px on phones, line-height 1.55): Descriptions capped at 40ch; FAQ answers at 62ch; service text at 56ch.
- **Lead** (400, clamp(17px, 1.35vw, 20px), line-height 1.5, max 44ch): The paragraph beside a section head, in graphite.
- **Label** (600, width 72, 12.5px, uppercase, 0.07em): Spec lines under project names, the masthead "The Collection — 2026", the folio "02 / 07", feature chips. The price tag uses the same voice at 650, width 80, 11.5px. Index numbers "No. 01" are the one heavier small label (700, width 110, 15px).
- **Wordmark** ("zubair.", 600, width 112, 24px, -0.045em) in the masthead and fixed bar; the closing giant wordmark at 300, width 112, clamp(84px, 20vw, 300px), line-height 0.78, -0.06em.

### Named Rules
**The Light Weight Rule.** Scale comes from size, not weight. Display and headlines stay at 500, numerals at 200, the giant wordmark at 300; names and headings sit at 500–600. Nothing large is set heavier than 600.

**The Width Axis Rule.** Archivo's width axis sets the voice: 110–112 for display, numerals and names, 100 for reading, 72–80 for spec lines and tags. Never introduce a second family.

**The Tabular Figures Rule.** Every number that indexes or prices (No. 01, $899, Day 2–7) uses tabular lining figures.

## Layout

A 12-column grid with a 24px gutter inside a 1440px container, padded by clamp(20px, 4vw, 64px) on each side. Paper sections breathe with clamp(96px, 12vw, 170px) vertical padding; consecutive sections drop their top padding so the ink rule of the next list carries the separation. Section heads split the grid: headline across columns 1–7, graphite lead aligned to the bottom of columns 9–12.

Object plates fill 100svh. Text sits in four columns (1–4, or 9–12 on flipped plates) and the screen object takes seven (6–12, or 1–7), alternating sides plate by plate. On the cover the headline spans columns 1–9, the offer and primary button sit bottom-right in 10–12, and the screen object (columns 5–12) rises from the lower right with its phone overlapping its left edge while numeral 01 bleeds off the lower left.

At 1000px wide and 720px tall and above, the cover and every work plate are sticky at the top, so each set slides over the last like a turning page; the screen object is capped so it fits the viewport height. Below 1100px the masthead nav hides and the cover stacks. Below 760px everything becomes a single column: index rows lose their category column, steps and prices stack with the highlighted one inset 22px, buttons in the closing plate go full width up to 320px, and the floating WhatsApp pill collapses to a 56px circle.

## Elevation & Depth

Depth belongs to the objects, not the interface. Paper sections are flat and separated only by rules. Device objects on their sets are lit like studio photography: a faint contact shadow plus two long, soft, negative-spread drops tinted warm brown rather than black, and an elliptical blurred floor shadow beneath the object. A faint diagonal glare sweeps across every screen's glass. Interface shadows are limited to button hover and the floating WhatsApp pill.

### Shadow Vocabulary
- **Studio screen** (`box-shadow: 0 1px 2px rgba(0,0,0,.14), 0 24px 50px -22px rgba(30,20,10,.38), 0 60px 110px -50px rgba(30,20,10,.30)`): The screen object on its set; soft and warm.
- **Studio phone** (`box-shadow: 0 2px 3px rgba(0,0,0,.2), 0 30px 50px -16px rgba(0,0,0,.55)`): The phone overlapping a screen.
- **Floor shadow** (radial gradient rgba(0,0,0,.28) to transparent, blurred 6px, 14% high, 7% below the object): The object resting on its set.
- **Button lift** (`box-shadow: 0 14px 30px -12px rgba(0,0,0,.45)`): Button hover, with a 2px rise.
- **Floating pill** (`box-shadow: 0 14px 34px -12px rgba(0,0,0,.5)`): The fixed WhatsApp pill.

### Named Rules
**The Lit Object Rule.** Only device objects are lit. Panels, rows, prices and steps on paper stay flat; separation on paper comes from rules, never shadows.

**The Warm Light Rule.** Long object shadows are tinted warm (rgba(30,20,10,…)) and kept soft, to sit on stone and muted sets without going grey or harsh.

## Shapes

Two shape families. Objects are physical devices with gently rounded corners: the screen at 18px with 10px glass inside a 9px bezel, the phone at 30px with 24px glass inside a 6px bezel, glass at 16:10 and 360:780. Everything interactive is a full pill (999px): buttons, the WhatsApp pill, price tags, feature chips; arrow discs, FAQ toggles and index swatches are circles. Paper structures are square-cornered and ruled: a 1.5px ink top rule opens every list, 1px hairlines divide rows and columns. The closing plate's reserved object is the one dashed shape (1px dashed paper at 45%, 16px radius), the empty frame awaiting No. 07.

## Components

### Buttons
Quiet, tactile pills that always point forward.
- **Shape:** Full pill (999px), 56px tall, with a 38px circular arrow disc at the right end.
- **Primary:** Ink ground, paper label (650, 16px), paper disc holding an ink arrow. Padding 0 10px 0 26px, gap 14px. Used on paper and on every colour set, including the cover and the clay price column.
- **Light:** Paper ground, ink label, ink disc with a paper arrow. Used only on the night closing plate.
- **Small:** 44px tall, 32px disc, 14.5px label; masthead and fixed bar, always ink.
- **Hover / Focus:** The button rises 2px and gains the button-lift shadow while the disc nudges 3px right, over 0.5s on the exponential ease. Focus shows a 2px currentColor outline offset 4px.

### Text Links
- **Visit link:** 600, 15px, with a 1.5px currentColor underline drawn as a background; on hover the underline retracts to the right and the diagonal arrow nudges up-right 2px.

### Chips
- **Feature chips:** Narrow uppercase spec voice in a pill, 6px 13px, with a 1px border at 40% of the plate's text colour (ink), no fill. Listed under each project description.
- **Price tag:** Ink pill, paper narrow uppercase label (11.5px, 650, width 80), 6px 11px. Only on the "Most chosen" price.

### Cards / Containers
There are no cards. Containers are ruled columns.
- **Corner Style:** Square.
- **Background:** Paper; the one highlighted item (Day 1 step, Business price) fills with clay and keeps ink text, graphite text turning to ink.
- **Shadow Strategy:** None (see The Lit Object Rule).
- **Border:** 1.5px ink top rule on the group, 1px hairline column and row dividers; the highlighted item drops its borders.
- **Internal Padding:** Steps 28px 28px 34px; prices 34px 32px 36px; phones stack to 24–30px vertical with the highlighted item inset 22px.

### Navigation
- **Masthead:** On the clay cover: wordmark "zubair.", spec line "The Collection — 2026", nav links at 15px/500 and 85% opacity rising to full on hover, small ink button.
- **Fixed bar:** Appears once the index band passes 35% of the viewport; frosted paper at 92% with saturate(1.4) blur(14px), hairline bottom border, slides in from the top over 0.6s. Same wordmark, nav at 75% opacity, small ink button. Nav hides below 1100px.
- **Floating WhatsApp pill:** Ink pill with paper text and icon, 52px tall, bottom-right, slides up after the cover and away on the closing plate; a 56px circle on phones.

### Collection Index (signature)
The catalogue's table of contents on paper. An ink-ruled ordered list; each row is a four-column grid (100px number, name, category, down arrow) with 20px vertical padding and a hairline below. Number in "No. 01" tabular form; name in the title voice with a 14px swatch dot in that object's set colour; category in graphite. On hover the row indents 14px, fills with a 10% tint of its set and the arrow drops 4px.

### Object Plate (signature)
A full-bleed muted set (100svh) with ink text: a giant thin numeral, the project name in display, a spec caption, a 40ch description, feature chips and a visit link on one side, and the screen object (optionally with an overlapping phone) on the other, alternating sides. A folio "02 / 07" sits top-right in the spec voice. The object rises into place (60px up, from 96.5% scale, opacity over 1s, transform over 1.4s, cubic-bezier(.16,1,.3,1)) when 15% of it is visible. Recordings load and play only while near the viewport.

### Closing Plate
The night set with paper text: display headline, lead, a light button with email and Instagram visit links, the dashed reserved frame holding a thin "07" and "Your business here", the giant thin wordmark, and a footer above a 1px rule of paper at 25%.

### FAQ
Native disclosure rows under an ink top rule. Summary in 500, width 104, clamp(19px, 1.6vw, 23px). A 34px circular hairline toggle holds a plus that rotates 45° and fills ink when open. Answers in graphite, max 62ch.

## Do's and Don'ts

### Do:
- **Do** give every new object its own full-bleed muted set and a matching swatch dot in the index; keep Clay (#B5877A) for No. 01 and the offer.
- **Do** check a new set against ink text: it must reach at least 5.6:1, like the six existing sets.
- **Do** keep type light: display at 500 and width 112, numerals at 200 and width 110, names and headings at 500–600, spec lines at width 72 with 0.07em tracking.
- **Do** number things like a catalogue: tabular numerals, "No. 01", "02 / 07", and let large numerals bleed off their left edge (-0.05em).
- **Do** separate paper content with a 1.5px ink top rule and 1px hairlines instead of cards.
- **Do** reserve shadows for device objects on their sets, using the soft warm studio screen shadow, the phone shadow and the floor shadow.
- **Do** animate with the exponential ease cubic-bezier(.16,1,.3,1): one rise per plate, nothing scattered, all of it removed under reduced motion.
- **Do** keep every button an ink pill with paper text and an arrow disc (paper pill only on the night plate), pointing to the same action: message for a free mockup.

### Don't:
- **Don't** use dark backgrounds with serif type and gold or warm-metallic accents; that is the look of the client sites, and the portfolio must never resemble them.
- **Don't** bring back bright saturated sets (raspberry, cobalt, ultramarine and the like) or white text on a colour set; the palette is stone and muted.
- **Don't** set display, numerals or headings heavier than 600.
- **Don't** introduce a second typeface; Archivo covers display, body and labels.
- **Don't** use set colours as small accents, borders or text on paper sections.
- **Don't** put projects in a uniform card grid under a headline; each object gets its own set.
- **Don't** add shadows, rounded containers or fills to paper-section lists, steps or prices beyond the one clay highlight.
