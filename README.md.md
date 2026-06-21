# Tyze Home Solutions Website

This is a simple GitHub Pages-ready website for Tyze Home Solutions.

## Files

- `index.html` - main website page
- `styles.css` - all styling
- `script.js` - menu, animations, copy buttons, and quote form behavior
- `assets/images/hero.jpg` - hero background image
- `assets/images/gallery/` - before and after gallery images

## Gallery image order

Keep the images named exactly like this:

- `1111.jpg` = project 1 before
- `2222.jpg` = project 1 after
- `3333.jpg` = project 2 before
- `4444.jpg` = project 2 after
- `5555.jpg` = project 3 before
- `6666.jpg` = project 3 after
- `7777.jpg` = project 4 before
- `8888.jpg` = project 4 after

## Hero image

Put the main hero background image here:

- `assets/images/hero.jpg`

## How the quote form works

This site uses a `mailto:` quote form.

That means:
- the customer fills out the form
- clicks **Open Email Draft**
- their default email app opens
- the message is pre-filled to `t-queen@sbcglobal.net`

This is good for GitHub Pages because GitHub Pages does not run server-side code.

## How to upload to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files and folders.
3. Go to **Settings**.
4. Go to **Pages**.
5. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main` and `/root`
6. Save.
7. Wait a minute or two for the site to publish.

## Editing text later

Open `index.html` and update:
- headings
- service descriptions
- area details
- testimonial section

## If images do not show

Check:
- file names match exactly
- capitalization matches exactly
- files are inside the correct folders
- extensions are correct (`.jpg`, `.png`, etc.)

If you use `.png` or `.jpeg`, update the image paths inside `index.html`.
