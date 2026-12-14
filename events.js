/* =====================================================================
   EVENTS  -  the only file you edit to change events on the site
   ---------------------------------------------------------------------
   EASIEST WAY: open  admin.html  (next to this file), change the event in
   the form, press "Copy", and paste the result over this whole file.

   BY HAND: every event needs  name, start  and  hours (or end).
     name / desc : { en: "English text", ar: "النص العربي" }   (desc is optional)
     start       : "2026-12-06 00:00"   (time in the timezone below, no offset needed)
     hours       : how long the event lasts, e.g. 24 or 48
     end         : optional instead of hours, e.g. "2026-12-08 00:00"
     image       : optional picture path, e.g. "images/my-event.webp"
     repeatDays  : optional, 7 = the event repeats every week
   The page shows the LIVE event first, otherwise the nearest UPCOMING one,
   and lists the others under it. Ended events disappear after hideAfterHours.
   Test any moment: open the site with ?now=2026-12-06T12:00:00%2B03:00
   ===================================================================== */
window.DT_EVENTS={
  gameVersion:"1.41.1",
  updated:"2026-12-02",
  timezone:{label:"Antalya (UTC+3)",iana:"Europe/Istanbul",offset:"+03:00"},
  hideAfterHours:48,
  events:[
    {
      id:"b2emo-winter",
      name:{en:"B2EMO Winter",ar:"B2EMO Winter"},
      desc:{en:"The event now runs for 48 hours.",ar:"يستمر الحدث الآن 48 ساعة."},
      start:"2026-12-06 00:00",   // <-- CHECK: set the real start time of the event
      hours:48,
      image:"images/b2emo-winter.webp"
    }
  ]
};
