# Changelog

## V0.2.9
- Event editor `admin.html`: change the current or next event from a form and copy the result into `events.js` (no coding)
- `events.js` is simpler: `start:"2026-12-06 00:00"` plus `hours:48` (no timezone offset needed)
- Echo Charge is now calculated and ranked (extra seconds on all 3 Depots, marked as an estimate)
- Optional fields for the exact price the shop shows for the next Critical Chance and Critical Amount
- Audited 3,000 random builds against an independent reference model: no differences

## V0.2.8
- New gold "ink" theme (dark and light) with a top bar showing the game version and the last site update
- Events panel: live or upcoming event with a countdown, start and end times in the visitor's local time, and a schedule of the next events
- All events, the game version and the last-update date are edited in one file: `events.js`

## V0.2.7
- Crit chances now show the chance of each crit roll (x1 Critical Chance, x2 Critical Chance...), matching the Droidex tables; "Guaranteed" appears when a roll is 100%
- The chance of reaching that many crits in one swing (the in-game "3x crit chance" number) is shown on the small line
- English headings use Arial Bold; Thmanyah Serif Display Black is kept for Arabic headings

## V0.2.6
- Removed the level 30 limit on Critical Chance and Critical Amount (any level can be entered)
- Crit chances now list x1 to x6 at all times: locked tiers are dimmed with their requirement (Multi-Crit level, or Chopper's Crit Expert upgrade for x6)
- Red "Guaranteed" tag when a tier reaches 100%, and larger percentage numbers
- Crit Expert can now unlock the sixth crit at Multi-Crit level 4
- Settings code now carries a format version (older codes no longer work)

## V0.2.5
- Arabic: the main result and Nova amounts no longer flip order; Arabic is now the default when any language in the browser list is Arabic
- Tested in a real browser engine on desktop and mobile, dark and light, English and Arabic

## V0.2.4
- Welcome notice on first visit with Discord and GitHub report buttons
- Fonts fixed: Thmanyah Serif Display Black for the header and headings only, Calibri for everything else (bold for important text, regular for the rest)
- Smooth animations (page load, bars, theme change, number count-up) and a bar showing what makes up a swing
- Discord support link added to the footer

## V0.2.3
- Arabic: Chopper shown as "Chopper (تشوبر)", options now "بدون / مصطحب / مصطحب مع كريت إكسبرت"
- Fonts: Thmanyah Serif Display for headings, Calibri for body text (Thmanyah Sans as fallback)
- Search and sharing tags, icon, and a link to report bugs

## V0.2.2
- Language switch no longer mirrors the layout
- Dark / light (off-white) theme toggle

## V0.2.1
- Arabic terms unified: نسبة الضربة الحرجة, مقدار الضربة الحرجة, مضاعف الضربة الحرجة
- Fixed signs and percents in Arabic numbers, run counts and spelling

## V0.2
- English and Arabic, language menu with the site version beside it
- Echo Charge (game 1.41) listed with its price, not ranked
- Gain in seconds and percent next to every upgrade
- New settings code format (older codes no longer work)

## V0.1
- First public version: crit odds, Chopper comparison, Nova Shop ranking, Super Rebirth timeline, settings code
