# Devrag B Deepak — Portfolio

A static personal portfolio built with plain HTML, CSS, and JavaScript. It has no framework, build step, API keys, or external services. It can be hosted from the repository root with GitHub Pages.

## Add a project

Open `app.js` and add one object to the `projects` array at the top. Keep these fields on each object:

- `number`: project label such as `P.02`
- `title`: project name
- `type`: short project category
- `tagline`: one-line hook
- `description`: project details
- `tech`: array of technologies
- `liveUrl`: deployed project URL
- `codeUrl`: source repository URL
- `proof`: a short, verifiable detail

The project card and its expandable details are generated from this array. The commented example object in `app.js` shows the shape to copy.

## Replace the photo

Replace `images/dev.jpg` with your photo, keeping the same filename and path. The hero uses `object-fit: cover` and the image has the alt text `Devrag B Deepak`. If the file is missing, a charcoal, orange, and purple gradient appears in its place.

## Add an email later

There is no email address or contact form in the current page. When you have an email to publish, add a `mailto:` link in the contact links section of `index.html` and change the visible label there.

## Publish with GitHub Pages

Push the files to a GitHub repository, then choose the repository root as the GitHub Pages publishing source in the repository settings. The page uses relative asset paths, so it works from a project repository URL as well as a custom domain.
