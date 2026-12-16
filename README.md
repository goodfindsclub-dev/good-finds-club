# GOOD FINDS CLUB — starter website

A responsive static website built with HTML, CSS and vanilla JavaScript.

## Preview locally
1. Unzip the folder.
2. Open `index.html` in a browser.

For best results, run a simple local server (for example VS Code Live Server).

## Publish free with Cloudflare Pages
1. Create a GitHub account and a new public repository.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
4. Select the repository. Use no build command; set the output directory to `/`.
5. Deploy. Cloudflare will provide a `*.pages.dev` address, subject to availability.

## Before publishing
- The six products are illustrative demo entries, not verified recommendations.
- Replace all demo names, descriptions, prices and image URLs in `script.js`.
- Replace each placeholder retailer URL in `showProduct()` with your own valid, approved affiliate URL.
- Use only images you have rights to use. Current Unsplash image URLs are visual placeholders; confirm their licence/terms and retain attribution if required.
- Add a real contact address and complete privacy/cookie/terms notices appropriate to your location and audience.
- Add the required Amazon Associate disclosure only after joining the relevant Amazon Associates programme. Follow each marketplace's current operating agreement and link rules.
- Do not claim products were tested unless you actually tested them.
- Prices and availability should be checked and date-stamped before publication.

## Editing products
Edit the `products` array near the top of `script.js`. Each object has:
`id`, `name`, `category`, `price`, `tag`, `description`, `image`, `featured`.
Add an `affiliateUrl` field for each real product and update `showProduct()` to use it.
