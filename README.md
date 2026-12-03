# amandamustardillustration.com

This is the complete website: one page with Work, Books, About and Contact. It needs no build step, so the files are served exactly as they are.

## What's where

| File or folder | What it is |
|---|---|
| `index.html` | The page |
| `css/site.css` | All the styling |
| `js/site.js` | Category filters, the shadowbox, the books shelf and the contact form |
| `content/portfolio.json` | Your portfolio pieces, in order. The first 12 are featured under "All". |
| `content/books.json` | The books on the shelf |
| `images/` | Every image on the site |
| `_redirects` | Sends your old Showit addresses (/about, /portfolio-1, /contact-form…) to the right part of the new page |
| `.pages.yml` | Settings for the visual editor (Pages CMS) |
| `404.html` | The "page not found" page |

The `.pages.yml` file is hidden on a Mac. To see it in Finder, press **Cmd + Shift + .** (period).

---

## Launch checklist

### 1. Make your accounts
- GitHub: https://github.com/signup
- Cloudflare: https://dash.cloudflare.com/sign-up

### 2. Turn on the contact form
1. Go to https://web3forms.com, enter the email address where you want messages to arrive, and create an access key. They email it to you.
2. Open `index.html` in a text editor and find `YOUR_ACCESS_KEY_HERE`.
3. Replace it with your key and save. The key is safe to be public.

### 3. Put the site on GitHub
1. In GitHub, click **New repository**. Name it `amanda-site`, choose **Private**, then **Create repository**.
2. On the next screen, click **uploading an existing file**.
3. Show hidden files (Cmd + Shift + .), open this folder, select everything inside it, and drag it all onto the GitHub page. Make sure `.pages.yml` and `_redirects` are included.
4. Click **Commit changes**.

### 4. Host it on Cloudflare
1. In Cloudflare, go to **Workers & Pages**, then **Create**, choose **Pages**, then **Connect to Git**.
2. Connect your GitHub account and pick `amanda-site`.
3. Build settings: Framework preset **None**. Leave the build command **empty**. Set the build output directory to `/`.
4. Click **Save and Deploy**. After a minute you get a test address ending in `.pages.dev`.
5. Check everything there: the filters, the shadowbox, the books links, the phone layout, and a test message through the form.

### 5. Turn on the visual editor
1. Go to https://app.pagescms.org and sign in with GitHub.
2. Allow it access to the `amanda-site` repository, then open it.
3. You'll see **Portfolio** and **Books**. Add, remove or drag pieces to reorder them, then save. Cloudflare republishes the site within a couple of minutes.

### 6. Point your domain at the new site
1. In Cloudflare, open your Pages project, then **Custom domains**, then **Set up a custom domain**. Add `amandamustardillustration.com`, then add `www.amandamustardillustration.com`.
2. Cloudflare shows you the records to change. Make those changes where your domain is registered.
3. Only change the website records. Leave any email (MX) records alone.
4. Wait. It usually takes minutes to a few hours, but can take up to 48 hours.

### 7. Cancel Showit, last
Once amandamustardillustration.com shows the new site and a test message arrives, download anything else you want from Showit, then cancel.

---

## Adding Undertow later
The Undertow page and its homepage section are saved on the "Undertow — on hold" page of the design canvas. When you're ready to launch the comic, ask Claude to add them to this site.
