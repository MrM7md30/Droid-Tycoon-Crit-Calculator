# Droid Tycoon Crit Calculator

A free calculator for **Star Wars: Droid Tycoon** (Fortnite). It shows how many seconds each pickaxe swing removes, compares Chopper, ranks Nova Shop upgrades by value per Nova, and plans Super Rebirth runs.

**Live site:** https://mrm7md30.github.io/Droid-Tycoon-Crit-Calculator/

Languages: English, Arabic (more coming soon). Themes: dark and light.

## What it does
- Average seconds removed per swing, including crit rolls and echoes
- Chance of each crit and the swing total at each step
- Chopper comparison (without, with, with Crit Expert)
- Upgrade ranking with the gain in seconds and in percent
- Super Rebirth timeline and Nova per run (Rebirth 20 to 40)
- Settings code (`MHD30-XXXXX-…`) to back up or share a build

## Accuracy
Checked against in-game numbers (21.45% for three crits at 131% crit chance, a 49.2 s normal hit and a 159.9 s first crit at pickaxe level 29 with R7). Crit Expert, the party bonus and Echo Strike prices are estimates. Checked against game version 1.41.0 notes; current game version in the page: 1.41.1.

## Editing events (owner)
**Easiest way: `admin.html`.** Open it (double-click the file on your computer, or `/admin.html` on the site). It loads the current events, you change the name, start time and duration (hours), press **Copy events.js**, then on GitHub open `events.js`, press the pencil icon, delete everything, paste, and press **Commit changes**. The site updates within a minute or two.

**By hand:** edit `events.js`:

```js
window.DT_EVENTS={
  gameVersion:"1.41.1",
  updated:"2026-12-02",
  timezone:{label:"Antalya (UTC+3)",iana:"Europe/Istanbul",offset:"+03:00"},
  hideAfterHours:48,
  events:[
    { id:"b2emo-winter",
      name:{en:"B2EMO Winter",ar:"B2EMO Winter"},
      desc:{en:"Short description",ar:"وصف قصير"},   // optional
      start:"2026-12-06 00:00",                      // time in the timezone above
      hours:48,                                       // or end:"2026-12-08 00:00"
      image:"images/b2emo-winter.webp",               // optional
      repeatDays:7 }                                  // optional, repeats weekly
  ]
};
```
- The page shows the **live** event first, otherwise the **nearest upcoming** one, and lists the others below it.
- To test any moment, add `?now=2026-12-06T12:00:00%2B03:00` to the end of the site address.
- Event pictures: PNG or WebP with a transparent background, about 500 px wide, put in `images/`.

## Run locally
Open `index.html` in a browser. Keep the `fonts/` folder next to it.

## Report a bug or suggest a feature
Open an issue: https://github.com/MrM7md30/Droid-Tycoon-Crit-Calculator/issues

## Credits
Made by **MrM7md30** · [Discord](https://discord.gg/76gsTRV277) · [YouTube](https://www.youtube.com/@MrM7md30) · [Twitch](https://www.twitch.tv/mrm7md30)

Data sources: Droidex guides, Droid Tycoon Tools and the Droid Tycoon wiki. Unofficial fan tool, not affiliated with Epic Games or Disney. Arabic headings use Thmanyah Serif Display Black, used with permission from its owner; English headings use Arial Bold; body text uses Calibri.

---

# حاسبة الضربات الحرجة لـ Droid Tycoon

حاسبة مجانية للعبة **Star Wars: Droid Tycoon** (فورتنايت). تبين كم ثانية تحذف كل ضربة فأس، وتقارن Chopper (تشوبر)، وترتب ترقيات متجر Nova حسب القيمة لكل Nova، وتخطط لرحلات السوبر ريبيرث.

**الموقع:** https://mrm7md30.github.io/Droid-Tycoon-Crit-Calculator/

اللغات: الإنجليزية والعربية (والمزيد قريباً). الثيمات: داكن وفاتح.

للإبلاغ عن خطأ أو اقتراح ميزة: افتح Issue من الرابط أعلاه.

**تعديل الأحداث (الأسهل):** افتح الملف `admin.html` (دبل كليك عليه على جهازك، أو `/admin.html` على الموقع)، غيّر الاسم ووقت البداية والمدة بالساعات، اضغط **نسخ events.js**، ثم في GitHub افتح `events.js` واضغط القلم واحذف المحتوى والصق النسخة واضغط Commit changes. يتحدث الموقع خلال دقيقة أو اثنتين.

**يدوياً:** عدّل `events.js`: `start:"2026-12-06 00:00"` (بتوقيت أنطاليا) و`hours:48` (مدة الحدث بالساعات). لاختبار أي وقت أضف `?now=2026-12-06T12:00:00%2B03:00` لنهاية الرابط.
