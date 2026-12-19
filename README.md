# Jenny Mae is having a baby!

A simple static site (no build step) that gently explains why there's no traditional
registry and lists the ways to send a gift.

## Editing

- **Payment handles, due date, theme:** `site.config.js`
- **Colors:** the theme blocks at the top of `styles.css`
- **Words:** `index.html`
- **Photos:** `images/`

### Switching colors once you know boy or girl

In `site.config.js`, change `theme: "neutral"` to `"boy"` or `"girl"`.
To preview first, open the site with `?theme=boy` or `?theme=girl` on the end of the URL.

## Hosting

Live at https://jennymaeiswithchild.com (Vercel, deployed from `main`). Every push redeploys automatically.
