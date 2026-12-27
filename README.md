# Royalton Inn Hotel – Liberty | Premium Website

Pure HTML5 + CSS3 + Vanilla JavaScript. No build step, no backend.
Upload the whole folder contents to cPanel `public_html` (or any shared hosting) and it works.

## Structure
```
index.html
css/style.css        (design system + animations)
css/responsive.css   (tablet + mobile)
js/main.js           (nav, booking -> WhatsApp, filters, tabs, reviews, lightbox, forms)
js/animations.js     (scroll reveal, counters, 3D tilt, parallax, preloader)
images/              (photos)
```

## Research findings used (verified, 26 Dec 2026)
Sources: Google Maps listing "Royalton Inn Hotel - Liberty" (maps.app.goo.gl/XEaGhigxFtQneL8G6)
and official website royaltoninnhotel.com.

- Rating 4.6, 611 Google reviews (Liberty listing)
- Address: 18, near Hafeez Kardar Road, adjacent to PTBB office, Block E2, Gulberg III, Lahore 54000
- Phone/WhatsApp: +92 321 4075111 (second: +92 321 4075222) · info@royaltoninnhotel.com
- Check-out: 12:00 PM (check-in time not published anywhere)
- Established in Lahore in 2017
- Rooms (official site): Single Rs.5,000 / Double Rs.6,000 / Twin Rs.6,000 /
  Triple Rs.7,000 / Quad-Family Rs.8,500 — all +Tax/Night, Wi-Fi, AC, TV, bathroom
- Services: free valet parking, restaurant (local & international), free Wi-Fi,
  car rental, room service, air conditioning
- Facebook & Instagram links as listed on the official site

## ⚠ Confirm with the owner before launch
1. **Two locations conflict:** The official website + its embedded map show a
   "Royalton Inn Hotel - Gulberg" (11-F Block H, Gulberg 2, 4.3★/1,180 reviews),
   while the Maps link given is "– Liberty" (Gulberg III, 4.6★/611).
   This site is built for **Liberty** and never mixes the two ratings/addresses.
   Room prices came from the shared official website — confirm they apply to Liberty.
2. **No food menu exists** on the website or Maps (no dishes/prices). Nothing was
   invented: the Dining section uses the verified claims and a "Get Today's Menu"
   WhatsApp button. Add the real menu when the owner provides it.
3. **Photos:** `images/room-twin-real.jpg` is the hotel's own photo. The other
   images are premium stock placeholders (Unsplash) because the old site's image
   files were mostly unreachable — replace them with the hotel's real photography
   before public launch so guests see the actual rooms.
4. Check-in time, tax rate, cancellation policy and opening hours were not
   published — the site asks guests to confirm instead of guessing.

## Old website weaknesses fixed
Empty Rooms page (booking button led to a blank page), clipped hero headline,
no menu/dining info, no rating/reviews/address on homepage, generic template look,
inconsistent SEO titles, slow loading, generic image alt text, dead social icons.

## Functionality notes
Reservations/contact use WhatsApp deep links (wa.me/923214075111) with dates,
room, guests and nights pre-filled — a static site cannot take payments or check
live availability without a backend/booking engine. Directions open the exact
Google Maps link provided. All buttons, filters, tabs, gallery lightbox,
review carousel and mobile menu are functional.
