# Commercial Solar Opportunity Finder website

This folder is a complete **GitHub Pages** website. It uses only:

- `index.html` — the page content
- `styles.css` — the design and mobile layout
- `script.js` — the optional video embeds

There is no Python, React, database, build command or server needed for this website.

The scanner itself remains hosted separately at Northflank. This website links visitors to it.

## Set the contact email before publishing

The Contact page lets a visitor fill in a request and opens their email app with the request already written. It needs your real email address first.

1. Open `script.js`.
2. Find this line near the top:

   ```js
   const CONTACT_EMAIL = "";
   ```

3. Add the email address where you want login requests to arrive. For example:

   ```js
   const CONTACT_EMAIL = "hello@yourcompany.co.uk";
   ```

4. Save or commit the change.

GitHub Pages is a static website host, so this method opens the visitor’s own email app rather than storing personal details in a database. It is simple, private and free.

## Put it on GitHub Pages

1. Go to [github.com](https://github.com) and sign in.
2. Click your profile picture (top-right), then **Your repositories**.
3. Click the green **New** button.
4. Name it something like `commercial-solar-opportunity-finder`.
5. Choose **Public**. Do not tick any of the boxes to add a README, `.gitignore` or licence — this avoids an extra step.
6. Click **Create repository**.
7. On the new repository page, click **uploading an existing file**.
8. Open this `github-pages` folder on your Mac. Drag **everything inside it** into GitHub: `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder. Do not upload the outer `github-pages` folder itself.
9. Click **Commit changes**.
10. In the repository, click **Settings**.
11. In the left menu, click **Pages**.
12. Under **Build and deployment**, choose **Deploy from a branch**.
13. Under **Branch**, select `main`, select `/(root)`, then click **Save**.
14. Wait a minute, refresh the Pages screen, and GitHub will show your live website address. It usually looks like:

   `https://YOUR-GITHUB-USERNAME.github.io/commercial-solar-opportunity-finder/`

## Add the two videos later

1. Upload each video to YouTube or Vimeo. You can set it to **Unlisted** if you do not want it appearing in public search results.
2. Open `script.js` in GitHub by clicking it, then clicking the pencil icon.
3. Find these two lines near the top:

   ```js
   scanner: "",
   mapbox: "",
   ```

4. Paste the scanner walkthrough link between the first pair of quote marks and the Mapbox setup link between the second pair. For example:

   ```js
   scanner: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
   mapbox: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
   ```

5. Click **Commit changes**. The video areas update automatically within a minute or two.

## Change the scanner link

The scanner links currently point to:

`https://web--solar-scanner--sz6xhpf6wj22.code.run`

If that address changes, use GitHub’s search button in the repository to search for `web--solar-scanner`. Replace every result with the new scanner address and commit the changes.

## Important limitation

GitHub Pages is excellent for this public introduction website. It cannot run the Python/Flask scanner itself, so keep the scanner on Northflank (or another Python host) and use this site to link to it.
