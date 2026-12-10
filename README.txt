MOOR WEALTH MEN'S CONFERENCE 2027 — REA RECONSTRUCTION
=======================================================

Live: https://henrimety.github.io/moorwealth-conference-rea/

Files
-----
index.html       Page structure and content.
register.html    Registration page with the published tiers and a live booking link.
member-area.html Expanded member-area page with sign-in/log-in tabs, event details, and a prototype status check.
sponsorship.html Sponsorship packages and package PDF link.
styles.css       Layout and visual styling.
script.js        Mobile menu, countdown, sponsor filters, tier selection, auth tabs, member status check, and the chat assistant.
assets/          Hero image, Moor Wealth logo, 2026 sponsor logos, and three
                 representative networking photographs from Pexels.

Viewing
-------
Open index.html in a browser. The page can also be served locally, for example:
    python -m http.server 8000
Then visit http://localhost:8000/

Content
-------
The reconstruction keeps the live site's 2027 dates, the two about paragraphs,
and all 10 2026 seminar sponsor entries: TDIP (Lagrange, GA), GG Granville
Enterprises (Columbus, GA), McConnell Jones (Texas / Georgia / North Carolina /
Washington DC), Davenport Worldwide (Atlanta, GA), Intelus (Birmingham, AL),
State Farm (Columbus, GA), Supreme Service Co (Columbus, GA), River City Sports
& Spine (Columbus, GA), Midtown Surgery (Columbus, GA), and National
(Columbus, GA).

The 2027 venue has not been announced. The site says so rather than inventing one.

The Register link opens register.html, which shows the published Early Bird,
Regular, and Late tiers and a single link to the live booking page. The live
booking is completed through Moor Wealth's secure checkout.

The chat assistant runs entirely in the browser; its answers are in the getReply
function in script.js. It covers dates, pricing, audience, format, registration,
sponsorship, and the 2026 sponsors.

Interactions
------------
The home page includes a countdown to January 15, 2027, sponsor location filters,
and an accessible FAQ. The registration page lets visitors select a tier. The
member-area page switches between sign-up and log-in prototypes, shows 2027 event
details, and includes a prototype status check. The sponsorship page highlights
the selected package. Prototype actions stay local; live booking and purchases
remain on Moor Wealth's secure site.

Images
------
The hero skyline image, Moor Wealth logo, and sponsor logos were retrieved from
the live Moor Wealth site and are used here for this static reconstruction. The
three networking photographs are representative Pexels images (photo IDs
9650288, 6285077, and 8761319) showing Black men in suits and corporate attire
at conferences and office meetings; they are not a record of the 2027 conference.