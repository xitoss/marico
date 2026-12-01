# Marico Business Services Sdn. Bhd. website

Static corporate website in HTML, CSS and vanilla JavaScript. No build step, framework, backend or Node.js is needed.

## Before going live

1. **Confirm the addresses.** The two company profile PDFs disagree, so no full address is published. See *Addresses* below.
2. **Confirm the domain.** Canonical and social-sharing links use `https://www.maricobusiness.com/`. If the site will live elsewhere, see *Connect a custom domain*.
3. **Confirm the governance details.** Leadership, shareholding and share capital are shown. Each can be hidden under `display` in `js/key_data.js`.
4. **Confirm photo permissions.** The collaboration photographs show other people and other companies' logos. Set `collaborationPhotos: false` to hide them.

## 1. Project structure

```
index.html, corporate.html, local-trade.html, international-trade.html,
consultancy.html, service-cleaning.html, contact.html   the seven pages
404.html                  shown by GitHub Pages for unknown addresses
css/style.css             the only stylesheet
js/key_data.js            company facts, contacts, people, addresses, markets
js/design_tokens.js       colours, fonts, sizes, spacing, animation
js/components.js          shared header, footer, cards, diagrams, form
js/icons.js               SVG icon set
js/main.js                start-up, navigation, animation, form handling
resources/                PDF files listed in the footer
media/                    logo, photographs, map, flags, fonts, CREDITS.md
favicon/                  browser and home-screen icons
sitemap.xml, robots.txt, .nojekyll
.github/workflows/        optional deployment workflow
```

`ref_data/` holds the source PDFs. It is listed in `.gitignore` so that they are not published. Keep it out if you upload files by hand.

## 2. Update company information

Edit `js/key_data.js`, save and reload. Empty strings hide the field.

| To change | Edit |
|---|---|
| Telephone, WhatsApp, email, hours | `contact` |
| Directors and staff, their email or telephone | `employees` |
| Milestones | `companyHistory` |
| Capital and shareholders | `shareCapital` |
| Market cards and map markers | `markets` |
| Online store links | `salesChannels[].url` |
| Social media links | `socialLinks` |
| Show or hide Corporate sections | `display` |

### Footer resources

Add or remove PDF files in `resources/`. The footer menu follows on the next deployment, and `company_profile.pdf` is shown as "Company Profile". This needs the **GitHub Actions** source in section 7: the workflow writes the file list, and branch deployment does not.

### Addresses

`addresses.business` and `addresses.registered` list every version found in the PDFs under `alternatives`. To publish one, copy the correct wording into `value` and set `confirmed: true`. Confirming the business address also enables the Google Maps directions link.

The alternatives are visible to anyone who opens `key_data.js`. Delete them once the right address is confirmed.

Service descriptions and page text are in the HTML pages.

## 3. Change design variables

Edit `js/design_tokens.js`. Each entry becomes a CSS custom property: `colors.accent` becomes `--color-accent`. `animation.enabled: false` turns off animation. Layout breakpoints (1000px and 680px) are fixed in `css/style.css` because CSS media queries cannot read variables.

## 4. Replace images

Photographs come in two sizes: `name.webp` (about 1000px wide) and `name-sm.webp` (about 520px, or 900px in `media/hero`). Replace both, keep the filenames and use a similar shape. If the size changes, update `width` and `height` on the `<img>`.

`media/logo/marico-logo.webp` is the official logo from the company profile with the scan background cleaned. The untouched extract is `marico-logo-original.png`. A vector or larger logo from the designer would be sharper. Image sources and licences are in `media/CREDITS.md`.

## 5. Preview locally

The site uses JavaScript modules, which browsers block when a file is opened by double-click. Use any local web server, for example:

- VS Code: install **Live Server**, right-click `index.html`, choose *Open with Live Server*.
- Python: run `python -m http.server 8000` in this folder and open the address it prints.
- XAMPP: copy the folder into `htdocs`.

## 6. Upload to GitHub

1. Create an empty repository on GitHub.
2. In this folder:

```
git init -b main
git add .
git commit -m "Marico corporate website"
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

## 7. Enable GitHub Pages

In the repository, open **Settings > Pages** and choose one source:

- **GitHub Actions** (recommended): the included workflow deploys each push to `main` and publishes only website files.
- **Deploy from a branch**: choose `main` and `/ (root)`.

All paths are relative, so the site works under `account.github.io/repository/`.

## 8. Connect a custom domain

1. In **Settings > Pages**, enter the domain. If deploying from a branch, GitHub adds a `CNAME` file; keep it.
2. At the domain registrar, add a `CNAME` record for `www` pointing to `YOUR-ACCOUNT.github.io`. For the root domain, add the `A` records listed in GitHub's Pages documentation.
3. Once the certificate is ready, tick **Enforce HTTPS**.
4. If the address is not `https://www.maricobusiness.com/`, change `site.baseUrl` in `js/key_data.js`, then replace the old address in the seven HTML files (canonical and Open Graph tags), `sitemap.xml` and `robots.txt`. The static copies exist because social networks and some search crawlers do not run JavaScript.

## Enquiry form

There is no server. The form checks the fields, then opens WhatsApp or the visitor's email app with the message filled in. The visitor presses Send there. Nothing is stored or sent by the website.
