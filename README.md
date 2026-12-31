# pricing.chadlawson.photos

Chad Lawson Photography pricing guide. Static site served by GitHub Pages from `main`, root folder.

`index.html` is generated. The source files are in `source/`: edit them there, then run `python3 build.py` inside that folder. It rewrites `index.html` in the root.

`source/lead.js` asks for a first name, last name and email once, keeps them on that person's device, and sends them to Chad's Studio at `https://book.clpcrm.app/lead`. Quotes go the same way, with a normal email as the fallback. There are no keys here: the door only accepts this site and can only add. The rules live in the Studio repo, `docs/website-form.md`.
