# Add a niche page

1. Copy a JSON file in `words/` to `<niche>--<service>.json`. Use lowercase letters, numbers and hyphens. Set `path` to `for/<niche>/<service>`.
2. Replace the words, booking URL, case links and film key. Keep four steps. Choose paper, black or red and follow a matching play example (pick, compare or path).
3. Add the matching file in `scenes/` with named exports `open` and `steps` (four scenes). Use the service drawing kit at 1000 × 820. Draw the finished state first. Give temporary pieces class `n-away` and supply a descriptive scene label. Optionally export an array named `beats` with the start times in milliseconds for the words of the second sentence. An optional `clip` export with local `mp4`, finished `still` and `label` can take the opening's place.
4. Run `node scripts/site/build.mjs for/` from the root. Check the generated HTML and booking links. The shared `public` switch in `pages/niche.mjs` defaults to false. Leave it off for private links.
5. Serve the root locally. Review both sizes, replay, keyboard, down button, reduced motion and JavaScript off. Include the generated HTML with its sources. Keep the page out of navigation and the sitemap.

## Fields that change what shows

- `explainer`: the wide film, directly under the opening. Set `src` (a local 16:9 mp4) and `poster` (its still) once the film exists. Until then, private drafts show an empty frame and public pages leave it out. A page with its own explainer drops the general film lower down.
- `label`: a plain note shown in the opening and beside the touch piece.
- `hold`: the reason a page must not be shown. A held page stays out of search even when `public` is on. Don't link to it.
- `proof.example`: use this for a made-up business with no case link. Say in the words that it isn't a real client.
