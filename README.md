# Maths Interactives

A student website of maths interactives. `registry.js` is the only file you edit: the homepage and site map both build themselves from it.

## The site

Address: https://lessismoore111.github.io/Maths/ (the capital M matters).
It is switched on in **Settings > Pages**, using the branch **main** and the folder **/(root)**. Changes to `main` go live within a few minutes.

## Switch on visit counting

1. Make a free account at goatcounter.com. The code you choose becomes `YOURCODE.goatcounter.com`.
2. In its settings, tick **Allow adding visitor counts on your website**.
3. In **Settings > Data collection**, untick **Sessions**. If you leave it on, students on identical laptops on the school network are counted as one person.
4. In `registry.js`, put your code between the quotes in `counter: ""`.

One count is one browser opening a page on one day. The same student on two days counts twice, and two students sharing a laptop on one day count once. Ad blockers and school filters can stop some counts.

## Add an interactive

1. Make a folder with a short name, such as `box-plots`, and put the page in it as `index.html`.
2. Just before `</body>` in that page, add:
   `<script src="../registry.js?v=5"></script><script src="../site.js?v=5"></script>`
3. Copy a block in `registry.js` and change the details. If you have a picture, save it in the folder as `thumb.jpg`; otherwise set `picture: false`.

Pages go under Maths unless you add `subject: "Geography"` or `subject: "Junior Maths"`. The tabs themselves are listed under `subjects` in `registry.js`.

Year 12 opens onto four cards: Data, Finance, Matrices and Networks. They are set under `subtopics` in `registry.js`. Each has its own link to share, such as `#year-12-networks` on the end of the site address.

Use `status: "draft"` to keep a page off the homepage. It still shows on the site map, and anyone with the link can open it.

## After changing site.js, style.css or the layout of registry.js

Change every `?v=5` in the pages to `?v=6`, and so on. This stops browsers mixing old and new files. Adding a page to the list doesn't need it: the new page just shows up within about ten minutes.

## The belt games

`certificate.js` makes the certificate for all three belts. It unlocks when every skill has a medal. The name typed on it is never saved. Medals are saved in the browser, so on a shared device use "Start fresh for a new player" at the bottom of the belt's page.

## Never put here

This site and its files are public. Keep out student names and results, SACs and their answers, and VCAA exam material.
