# Daniel Nekludov, portfolio

A single-page personal website: intro, featured projects, skills, education, experience and contact links.

- Plain HTML, CSS and JavaScript, no build step.
- Fonts from Google Fonts, tech logos from [Devicon](https://devicon.dev/) via jsDelivr.
- Open `index.html` in a browser to view it locally.

## Structure

```
index.html      page markup (nav, hero, sections, footer)
css/style.css   all styles, grouped by section with a table of contents at the top
js/data.js      content: projects, skills and the logo for each tech tag
js/main.js      renders projects and skills, scroll animations, section dots
assets/         images
```

To add or edit a project or skill, change `js/data.js` only.

## Deploying

Any static host works. For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
