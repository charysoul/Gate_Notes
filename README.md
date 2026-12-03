# View-only PDF Library (GitHub Pages)

A simple website where you upload PDFs and visitors can **read** them in the browser —
there is no download button, no print, no right-click, no text copying.

## One-time setup (about 5 minutes, works from phone or laptop)

1. Go to **github.com → New repository**. Give it a name (e.g. `pdf-library`),
   set it to **Public**, and create it.
2. On the new repo page tap **"uploading an existing file"** (or *Add file → Upload files*).
   Upload **everything inside this folder** (`index.html`, `viewer.html`, `config.js`,
   `.nojekyll`, `README.md`, the `assets` folder and the `pdfs` folder). Commit.
3. Go to **Settings → Pages**. Under *Build and deployment* choose
   **Source: Deploy from a branch**, **Branch: main**, folder **/(root)**, and Save.
4. After about a minute your site is live at
   `https://YOUR-USERNAME.github.io/pdf-library/`

## Adding a PDF

Open the `pdfs` folder in your repo → **Add file → Upload files** → pick the PDF → Commit.
Refresh the site — it shows up automatically. Delete a PDF from the folder to remove it.

Tip: the file name becomes the title (`Climate_Notes_Week3.pdf` → "Climate Notes Week3").

## Settings

Edit `config.js` to change the site title, subtitle, or add a watermark
(faint diagonal text such as your name over every page).

## Folders

Put PDFs inside sub-folders of `pdfs` (e.g. `pdfs/Architecture/Planning.pdf`). The site shows them
as clickable folders. A folder only appears once it holds at least one PDF.

## Login (optional)

1. Open `https://YOUR-USERNAME.github.io/REPO/hash.html`, type a username and password, tap **Make line**.
2. In the repo, open `config.js`, click the pencil, and paste the line inside `users: { ... }`.
   For several people, paste one line each. Commit.
3. Visitors now see a sign-in page first. To remove someone, delete their line.
Leave `users: {}` empty to have no login.

The login stops casual visitors only: the PDF files are still public to anyone who knows the
direct file link or opens the repo. Use Google Drive sharing or a service like Supabase for real privacy.

## What "can't download" really means

The viewer draws each page as an image, so visitors get no download/print/save button,
right-click and copy are disabled, and Ctrl+S / Ctrl+P are blocked. That stops ordinary
viewers.

It is **not** absolute protection:
- A GitHub Pages repo must be public, so anyone who opens the repo itself on github.com
  can download the original file.
- Screenshots and screen recording can't be blocked by any website.
- A technical person can pull the file from the browser's developer tools.

For sensitive documents, add a **watermark** in `config.js` so any copy is traceable.
