# Kova Digital

A React + TypeScript adaptation of the supplied Teal Treasury Landing template, customised for Kova Digital.

## Run locally
- Install Node.js 22+
- Run `npm install`
- Run `npm run build`

## GitHub Pages
The included GitHub Actions workflow builds the Vite app and deploys `dist` to GitHub Pages on pushes to `main` or `master`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.

## Before publishing
- Replace the workbench items if you want to feature different projects.
- The template's email CTA currently has no real submission endpoint; connect a form service or backend before treating it as a live enquiry form.
- The dashboard hero still contains the template's interactive account/transfer metaphor. Its figures are illustrative UI, not Kova business data.
