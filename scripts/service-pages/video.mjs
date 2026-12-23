import videos from './videos.mjs';

const site = 'https://www.revelationagency.com';
const attr = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function mediaURL(path) {
  const url = new URL(path, site);
  if (!/^https:\/\//i.test(path) && !/^\/(?![\/\\])/.test(path)) {
    throw new Error(`Use a site path or HTTPS media URL: ${path}`);
  }
  return url;
}

function youtubeId(url) {
  const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '');
  if (!['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) return null;
  const id = host === 'youtu.be' ? url.pathname.slice(1)
    : url.pathname === '/watch' ? url.searchParams.get('v')
    : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1];
  if (!/^[\w-]{11}$/.test(id ?? '')) throw new Error('Expected a YouTube video URL');
  return id;
}

export function renderVideo(slug, name) {
  const { src, poster, captions, description, uploadDate } = videos[slug];
  if (!src.trim()) return null;

  const url = mediaURL(src.trim());
  const id = youtubeId(url);
  const embed = id && `https://www.youtube-nocookie.com/embed/${id}`;
  if (!poster || !description.trim()) {
    throw new Error(`${slug}: supply a poster and a description`);
  }
  if (captions) mediaURL(captions);
  const title = `${name} in 60 seconds`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: title,
    description, thumbnailUrl: mediaURL(poster).href,
    uploadDate: uploadDate || undefined,
    ...(id ? { embedUrl: embed } : { contentUrl: url.href }),
  };
  const source = id ? `data-embed="${embed}" data-youtube="${id}"`
    : `data-src="${attr(src.trim())}" data-captions="${attr(captions || '')}"`;
  return {
    head: `
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
    html: `<section class="sm-film" data-service-video ${source} aria-label="${attr(title)}" aria-description="${attr(description)}">
<div class="sm-film__box sm-player">
<button type="button" class="sm-poster" aria-label="Play ${attr(title)} with sound"><img src="${attr(poster)}" alt="" loading="lazy" decoding="async"><i aria-hidden="true"></i></button>
</div>
<div class="sm-in sm-film__row"><h2>${attr(title)}.</h2><button type="button" class="sm-toggle"><i aria-hidden="true"></i><span>Watch with sound</span></button><span role="status"></span></div>
</section>`,
  };
}
