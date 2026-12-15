# Neo

## Browser navigation

Neo's public repository contains the browser frontend and static assets. The client-side browser keeps navigation inside Neo's in-page viewer.

External page requests are sent to the private Base44 backend configured by the frontend. The backend implementation is maintained in the Base44 app, not in this repository. The browser's search entry point is also routed to Base44.

Some websites may still refuse proxy access or require authentication, WebSockets, service workers, or browser features that an iframe or remote-page viewer cannot fully support. Neo does not bypass sign-in requirements, network restrictions, or a site's access rules.

## Cursor

The existing Neo cursor effects remain part of the parent website. The browser iframe retains the permissions required for fullscreen, autoplay, gamepad, and pointer-lock where the destination site supports them.

## Notes

The old public Node proxy handlers have been removed. The optional Node server in this repository serves the static frontend and routes the legacy search entry point to Base44; it does not fetch remote pages itself.

The browser client is necessarily public because it runs in visitors' browsers. Do not put backend implementation details, credentials, or private secrets in client-side files.

## Search and navigation

Plain-text searches and typed URLs are loaded inside Neo's in-page browser. No automatic external-tab opening is used by the Neo Browser address bar.

## Performance

External page fetching, response rewriting, and caching are handled by the private Base44 backend.

## Text Randomizer

The homepage random-text feature and its settings are part of the frontend. Its wording and display preferences are controlled by the Neo site.
