# Unifour Fresh

A free, installable local food finder for Hickory and the Unifour. Plain HTML, CSS and JavaScript: no build step, nothing to compile.

## Put it online (about 5 minutes, free)

The app must be served over https for install, offline use and "Use my location" to work.

**Netlify Drop (easiest, needs a computer):**
1. Unzip this folder.
2. Go to https://app.netlify.com/drop and drag the `unifour-fresh` folder onto the page.
3. You get a link like `https://something.netlify.app`. Create the free account when asked so the site stays up, and rename it under Site settings.

**GitHub Pages:** create a repository, upload these files to it, then Settings > Pages > Deploy from branch > main.

**Cloudflare Pages** works the same way: upload the folder.

## Install it on a phone
- iPhone: open the link in Safari, tap Share, then Add to Home Screen.
- Android: open the link in Chrome, tap the menu, then Install app.

## Switch on sign-in, sync, reviews and corrections (optional, free tier)
Until you do this, the app hides those features and saves everything on each person's device.
1. Create a free project at https://supabase.com.
2. SQL Editor > New query > paste everything from `supabase-setup.sql` > Run.
3. Authentication > URL Configuration: set Site URL to your app's link, and add the same link under Redirect URLs.
4. Project Settings > API: copy the Project URL and the `anon` public key into `config.js`.
5. Upload the changed `config.js`, and change `VERSION` in `sw.js` (for example to `unifour-fresh-2`) so phones fetch the new files.

Moderating: reviews are in Table Editor > reviews (set `hidden` to true to take one down). Corrections people send are in Table Editor > suggestions.
Supabase's built-in email is rate-limited to a few sign-in emails per hour; connect your own email sender under Authentication > Emails before a public launch.

## Change the listings
Everything is in `data.js` (one long line of JSON; paste it into a JSON formatter to edit comfortably).
Each place: `n` name, `id` web-safe id (do not change once reviews exist), `t` town, `ll` [latitude, longitude] if you know the exact spot,
`a` street address, `k` how you buy (stand, market, upick, csa, online, hfm, store, eat, maker, appt), `p` products
(veg, fruit, beef, pork, poultry, lamb, eggs, dairy, honey, mushrooms, seafood, flowers, pantry, drinks), `d` description, `h` hours text,
`o` schedule rules like `{"d":[6],"m":[5,8],"s":"8:00","e":"12:00"}` (d = days, 0 is Sunday; m = first and last month; s and e = start and end),
`ph` phone, `w` website, `buys` names of listed farms a restaurant buys from.
`how` ways to order ahead, shown under How to get it, e.g. `[{"m":"online","url":"https://...","n":"Order by Thursday, pick up Saturday."}]`.
`m` can be `online` (their shop), `ship` (shop that mails it), `preorder` (add `via`: text, call or email, and `to`: the number or address), `deliver` (with `via` and `to`) or `csa` (with `url`).
Walk-in, market, appointment and call-first options are filled in automatically from `k`, `h` and `ph`.
After editing, bump `VERSION` in `sw.js`.

## Good to know before a public launch
- Listings were checked against the Catawba County Cooperative Extension Local Food Guide in December 2026. Hours and market dates change every season.
- The street map uses OpenStreetMap's free tiles, which are fine for a small local app. If traffic grows, switch the tile URL in `app.js` to a hosted provider.
- "Unifour Fresh" is a working name. Search it and check trademarks before you promote it.
- If you collect emails for sign-in, add a short privacy policy page and link it from the About screen.
