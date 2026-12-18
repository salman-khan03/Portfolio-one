/** Turn a YouTube / Loom / .mp4 URL into an embeddable description. */
export type VideoEmbed = { kind: "iframe"; src: string } | { kind: "video"; src: string } | null;

export function videoEmbed(url: string): VideoEmbed {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}` };
  const loom = url.match(/loom\.com\/(?:share|embed)\/(\w+)/);
  if (loom) return { kind: "iframe", src: `https://www.loom.com/embed/${loom[1]}` };
  if (/\.(mp4|webm)(\?|$)/i.test(url)) return { kind: "video", src: url };
  return null;
}
