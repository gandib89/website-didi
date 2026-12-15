# DCT Bangkok website

Static website for Dee Corporate Consulting and Training, served by GitHub Pages at www.dctbangkok.com (see `CNAME`).
There is no build step: edit the files and push.

## Folder map

```
index.html              All page content (HTML only)
css/
  base.css              Brand colors (CSS variables), reset, shared headings
  layout.css            Header, navigation menu, page switching, footer
  components.css        Pieces reused on several pages (panel, program block, photo grid, utilities)
  pages/                One stylesheet per page: home, about, programs, testimonials,
                        partnerships, tours, contact, blogs
js/
  navigation.js         Shows one page at a time based on the URL (#about, #programs, ...)
  program-tabs.js       Completed / Upcoming tabs on the Programs page
  contact-form.js       Sends the contact form to Formspree
assets/                 Images and logos
```

## How the pages work

`index.html` contains every page as `<div class="page" data-page="NAME">`.
The URL hash chooses which one is visible, for example `www.dctbangkok.com/#programs`.
Each page starts with a banner comment such as `<!-- ===== PAGE: Programs (#programs) ===== -->`, so search for `PAGE:` to jump between them.

To link to a page from anywhere, use `<a href="#contact">...</a>`.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Common edits

### Add a completed program

1. Put the photos in a new folder, for example `assets/My_New_Program/`.
2. In `index.html`, search for `Program:` and copy one whole block: the `<!-- ---- Program: ... ---- -->` comment, the `<div class="program-category">` and the `Photos` grid after it.
3. Paste it at the top of the Completed tab (newest first), then change the comment, title, text and image paths.

### Change the upcoming programs list

Search for `program-tab-upcoming` and edit the bullet lists inside it.

### Add a testimonial

Search for `Session:` to find the training session, copy one `<!-- Testimonial: ... -->` block inside its `testimonials-grid`, and change the initials, name, role and quote.
For a new session, copy a whole `<!-- ---- Session: ... ---- -->` block.

### Add a partner

Put the logo in `assets/partner_logos/`, then copy one `<!-- Partner: ... -->` block on the Partnerships page.

### Add a trusted-institution logo

Put the logo in `assets/trusted_logos/`, then copy one `<div class="trusted-logo-item">` line in the right category on the Home page.

### Add a new page

1. Add `<div class="page" data-page="NAME">...</div>` to `index.html`.
2. Add a menu link: `<li><a href="#NAME" data-page="NAME" class="nav-link">Title</a></li>`.
3. If it needs its own styles, create `css/pages/NAME.css` and add a `<link>` for it in the `<head>`.

### Change brand colors

Edit the variables at the top of `css/base.css` (for example `--color-primary`). Every page picks up the change.
