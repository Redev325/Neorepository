

## Neo Browser navigation

- The browser's own React page handles the address bar and creates the viewer inside Neo. Submitting a search or website address stays in that viewer rather than opening a separate desktop tab.
- Searches and external website addresses are routed through the existing `/api/search` and `/api/proxy` endpoints. The root Node server in `server.js` uses `handlers/search.js` and `handlers/remote-content.js` to handle those requests.
- To run the complete browser backend, use Node.js with `npm install` followed by `npm start`. A static-only host such as GitHub Pages or a DNS-only host cannot execute the proxy endpoint; in that setup external browsing needs a separately deployed proxy API configured through `window.NEO_PROXY_ORIGIN`.
- Some websites may still refuse proxy access or require authentication, WebSockets, service workers, or browser features that an iframe cannot fully support. Neo does not bypass sign-in requirements, network restrictions, or a site's access rules.

## Cursor

The existing Neo cursor effects remain part of the parent website. The browser iframe retains the permissions required for fullscreen, autoplay, gamepad, and pointer-lock where the destination site supports them.

## Notes

The browser navigation override was removed because it intercepted the React address-bar form before the app could render its iframe. Neo now uses the browser page's native in-app navigation and its own Back, Forward, and Home controls.

## Search and navigation

Plain-text searches and typed URLs are loaded inside Neo's iframe. No automatic external-tab opening is used by the Neo Browser address bar.

## Performance

External page content is fetched through the configured proxy backend. Proxy responses are not cached by the current server handler.

## Text Randomizer
List of text:
"Insert text" "I see you" "Study more" "Games and more" "Martin is gay" "Hello" "Why are you here" "Is this website goated" "Please press esc refresh and power to go to the movies tab (please don't do it)" "Please press Ctrl shift refresh to go to the games tab" "Please press Ctrl shift and q 2 times to get secret games" "Made with hopes and dreams" "Ok" "I know your IP address" "wsp" "Please never enter this website again" "This is a dream and you are hallucinating being here" "Insert funny joke" "Next neo update is in 2099" "Welcome ig" "We have been notified to ban you from this website please do not come back" "I know what you did" "Ouu Shi" "Hi thanks for seeing this website with a lot of games" "you are not supposed to be here" "Error 463: failed to parse packaging" "Error 436: If you see this error your data has been breached and your information is public" "Please dont take any of these jokes to seriously" "I know where you live" "Ip address found!:198.125.87.210" "if you see this congratulations you have found the most rarest text insert ever" "OOPS if you happen to see this text Were sorry!" "Send yams" "this text is from 2026" "Wsp" "Please exit this website immediately as your account has been compromised." "Please-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exitPlease-exit" "Um I cant type anything??????" "Please help me code this website" "I know what you're doing right now"

Keep in mind if you want to remove this fork it and remove it manually or disable the setting in neo website

