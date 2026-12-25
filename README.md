# BTS by Waliah website

The website for BTS by Waliah, a social media marketing and content studio in the GTA, Ontario. It's a plain static site (HTML, CSS and a little JavaScript), so it needs no build step and runs as-is on GitHub Pages.

## What's in here

| File | What it is |
| --- | --- |
| `index.html` | Homepage: teal hero, intro, Our Specialty, Our Process, Our Work, contact form, footer |
| `privacy.html` | Privacy policy page |
| `terms.html` | Terms of service page |
| `css/styles.css` | All styles and brand colours |
| `js/main.js` | Hero glide on first scroll, and contact form sending |
| `assets/logo.png`, `assets/favicon.png` | Logo and browser tab icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Put it on GitHub

1. Sign in to GitHub and create a new repository named `bts-by-waliah` (Public, no README).
2. On the new repo's page, click **uploading an existing file**.
3. Unzip this folder and drag everything inside it (not the folder itself) into the upload area. Make sure `css`, `js` and `assets` come along, and the hidden `.nojekyll` file if your computer shows it.
4. Click **Commit changes**.

## Turn on GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.
3. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/bts-by-waliah/`.

To use your own domain (like `btsbywaliah.com`), add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Connect the contact form (Formspree)

Until this is done, the form shows a message asking people to email instead.

1. Create a free account at https://formspree.io with `btsbywaliah@yahoo.com`.
2. Create a new form. Formspree gives you an endpoint like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, find `YOUR_FORM_ID` and replace it with the part after `/f/` (for example `abcdwxyz`). Commit the change.
4. Send yourself a test message from the live site and confirm it in your inbox.

The free plan has a monthly submission limit. Since Formspree stores the messages, you may want to name it under "Storage and sharing" in `privacy.html`.

## Making changes

- **Text:** edit `index.html`, `privacy.html` or `terms.html` directly on GitHub (pencil icon), then commit.
- **Colours:** change the values at the top of `css/styles.css`.
- **Our Work:** the section says "Coming soon!" with a link to the Canva deck. Replace that block when the portfolio is ready.
