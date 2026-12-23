# Wide service videos

Each module in `pages/` has one matching row in [videos.mjs](videos.mjs). An empty `src` preserves the page's original film or “Video coming soon” scene (older films play wide on phones as well). There is no new player, script, stylesheet or video schema in that case.

## Put a video in one page

For a ready local video, put the MP4 and 16:9 still under `assets/video/services/`. In `scripts/service-pages/videos.mjs`, replace just the `websites` line with this example, using the real files, description and upload date.

```js
  websites: { src: '/assets/video/services/websites.mp4', poster: '/assets/video/services/websites-wide.jpg', captions: '/assets/video/services/websites.vtt', description: 'See how we plan, design and build a website.', uploadDate: '2026-12-23' },
```

For YouTube, the one-line replacement looks like this. Replace `VIDEO_ID_11` with the 11-character ID and use the real upload date.

```js
  websites: { src: 'https://www.youtube.com/watch?v=VIDEO_ID_11', poster: '/assets/video/services/websites-wide.jpg', captions: '', description: 'See how we plan, design and build a website.', uploadDate: '2026-12-23' },
```

From the repository root, run `node scripts/service-pages/build.mjs websites` for that page, or `node scripts/service-pages/build.mjs` for all 13. Review the generated page. To undo, clear `src` and rebuild.

- Use a local still. The player requests no media, captions or YouTube code before activation. The existing client examples on the Video page are separate.
- For a file, use site-root paths or HTTPS URLs. A different origin must allow CORS for both media and captions. Captions are optional: our films carry their words on the picture, so a WebVTT file is offered in the player and starts off.
- A page can hold a second film: add `extraFilm('Name', 'key')` in the page and a `key` row in videos.mjs. It stays hidden until the row has a `src`.
- YouTube handles its own captions. Publish the English track in YouTube Studio and allow embedding. The privacy-enhanced embed requests captions on, inline playback and sound. The player offers a direct link if YouTube is blocked.
- Set the real `uploadDate` in ISO format for Google video eligibility. An unknown date is omitted. The build emits one VideoObject with an absolute thumbnail and the file or embed address only for a configured film.
