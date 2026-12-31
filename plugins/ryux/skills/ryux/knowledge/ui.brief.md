# UI design

Gives a product a visual system: hierarchy, type, layout, density, color, icons, and detail craft that communicate instead of decorate.

> Brief of `knowledge/ui.md` for the Quick and Standard paths: Required rules with their Do and Do not in full; every other rule as one line. For the reason, the exceptions, or the full text of a rule, open `knowledge/ui.md` and search its ID.

### RX-UI-01 [Required] [Quality Lock] Hierarchy follows priority
- Do: Make the primary action and the key information the most prominent things in each area, with one clear focal point.
  - Place each control next to the data it changes (a hide-balance toggle beside the balance it hides, not in the header).
  - Make the primary action read as an action, not a place: its own button with an action label. It may sit in the center of a bottom bar when it is clearly different from the tabs (its own shape, color, and size, with room around it), but it is never styled as one of the tabs and never crammed between them.
  - Use one display size per screen, for its single most important number or heading.
  - Show each fact and each action once per view. When an action needs two places (a header and a bottom bar), each appears only at the widths where the other is hidden. Show a state as text, not as a disabled button ("Up to date", "All drafted").
  - Group with space, a heading, or one divider before a box. Label a section only when its content does not say what it is.
- Do not: Give everything equal weight, let decoration outrank content, park a control far from what it acts on, make the main action look like one more tab, repeat a count or an action in the same view, wrap every section in its own bordered card, or put a small uppercase label above every block.

### RX-UI-03 [Preferred] [Quality Lock] One spacing and type scale: Use the project's spacing and type scale, or define one (for example multiples of 4 or 8), and align elements to a shared grid.
### RX-UI-04 [Preferred] [Quality Lock] A palette with roles: Use a small set of colors with defined roles: surface, text, accent for the primary action, and status colors.
### RX-UI-05 [Preferred] Layout from content, not a template: Choose the layout from the content, the task, and the reference screens.
### RX-UI-10 [Preferred] Visual language is chosen, not defaulted: Derive the art direction from the brand, the audience, the product context, and reference screens, and write it as a Visual Brief (template in knowledge/imagery.md) (objective, concept, composition, color, material,…
### RX-UI-26 [Preferred] With no direction given, discover three and let the user choose: Build three directions from the Product Discovery answers (RX-PR-13) and the direction grammar (knowledge/ui.md), and name the category default:
  - Name the default as it looks now, which can be more than one look: for…
### RX-UI-31 [Preferred] A palette is built from roles, not picked: Build the palette in this order and write it down:
  - roles: dominant, supporting, action accent, neutrals, and semantic colours;
### RX-UI-33 [Required] A direction moves to a new surface by its brand layer, not its mockups
- Do: Carry the brand layer and decide the rest again for the new surface:
  - carry: the type pair, the colour roles, shape, voice, and the signature as one motif; in task UI the direction shows through these, not through the marketing page's imagery
  - decide again for the surface's job: density, components, navigation, hierarchy, and motion, with Frame and Explore for that surface (capabilities/design.md, stages 2 and 3)
  - a device mockup inside a marketing image is illustrative, a stand-in for screens nobody had designed; never trace the real screens from it
  - imagery in the app is optional and small: one or two moments at most that have room for it (an empty state, a success), sized to the component it sits in (a spot illustration in a card, not a landscape band); never behind data, figures, or actions; an asset that fails the craft read (RX-UI-30) is left out. Content art is not brand imagery: in a product whose items carry their own art (events, books, music, dishes, places), every item gets its own, at full strength in its frame (RX-UI-21)
  - give the app's brand band one surface treatment taken from the direction's grammar (material, shape, colour), so it is not a flat fill: contour lines for a direction grounded in a landscape, a tonal gradient with a soft light for a warm one, soft shapes for an organic one, glass only when the material is glass or digital; one treatment across the app, drawn flat or as an effect (not a picture), text over it still passing contrast (RX-A11Y-01), and never a trend effect the direction does not call for
  - write a surface entry in the DESIGN.md direction block: what carries, what changes, and which moments, if any, hold imagery
- Do not: Rebuild the marketing page's phone mockup as the app, read a direction written for a page as the spec for task screens, set a landscape render behind a balance or a form, add imagery to a screen only so it looks less plain, leave the brand band a flat fill when the direction has a ground, or pick blobs or glass because they are in fashion.

### RX-UI-14 [Preferred] [Quality Lock] Type that is set, not only sized: Set the type, not only its size:
  - body paragraphs at 45 to 75 characters per line, checked in the render
  - line-height from size: about 1.5 for body, 1.2 to 1.3 for headings, about 1.1 for display
  - small…
### RX-UI-15 [Preferred] [Quality Lock] Detail craft: Center icons on the optical middle of the text beside them and size them to its line-height, with each icon's glyph centered in its own box (drawn on the set's full grid, or constrained to the center), so an icon that…
### RX-UI-20 [Preferred] An icon means one thing, and says it: Pick each icon for the action or concept it stands for, not for its look.
### RX-UI-35 [Contextual] Translucent surfaces stay readable: Check the text and icons on it against every background it can sit over (photos, video, the busiest part of a scrolling page), not only the calm one in the mockup, and raise the blur and the opacity of the fill until…
### RX-UI-36 [Preferred] A selected option looks chosen, not pressable: Mark the selected option as a state: a check or radio mark, a stroke, and a tint of the action colour, with the label still dark on it;
### RX-UI-37 [Preferred] The step indicator stays quiet: Show the current step and how many are left in a plain, small form ("Langkah 2 dari 3", a thin bar, simple dots) that sits above the task and takes less weight than the screen's title and its options (RX-UX-02).
### RX-UI-38 [Preferred] The first screen shows there is more: Let the edge of the first screen show that the content goes on.
### RX-UI-41 [Contextual] The thing being worked on is the picture, and its state shows on it: Name the object the user works on and where it goes when the work is done, then draw that, not scenery around it.
