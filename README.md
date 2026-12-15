# Neo

## Browser

Neo Browser uses direct iframe navigation. Enter a website address to load it in the browser frame, or enter a search term to search with Bing. The Back and Forward controls keep the addresses opened during the current browser session.

Websites control whether they allow iframe embedding. Some websites may refuse to appear inside Neo or may require sign-in; Neo does not alter those site restrictions.

## Hosting

The public website is published as static files through GitHub Pages at `neo.pntr.dev`. The repository's CNAME and Pages hosting setup are kept in place.

The optional Node.js server supports Neo's site-search route and static-file testing. GitHub Pages serves the public frontend directly.

## Cursor and game viewer

The existing Neo cursor effects remain part of the parent website. The browser iframe retains permissions for fullscreen, autoplay, gamepad, and clipboard features where the destination site supports them.

## Text Randomizer

The homepage random-text feature and its settings are part of the frontend. Its wording and display preferences are controlled by the Neo site.
