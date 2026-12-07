const fs = require("node:fs/promises");

const API_KEY = process.env.YOUTUBE_API_KEY;
const HANDLE = (process.env.YOUTUBE_HANDLE || "@0x0studioss").replace(/^@/, "");
const OUT = "stats.json";

if (!API_KEY) {
  console.error("Missing YOUTUBE_API_KEY secret.");
  process.exit(1);
}

async function yt(path, params) {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  for (const [k, v] of Object.entries({ ...params, key: API_KEY })) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
  }
  const res = await fetch(url);
  const body = await res.json();
  if (!res.ok) throw new Error(body.error?.message || `YouTube API error: ${res.status}`);
  return body;
}

async function main() {
  const channelData = await yt("channels", {
    part: "snippet,statistics,contentDetails",
    forHandle: HANDLE
  });
  const channel = channelData.items?.[0];
  if (!channel) throw new Error(`Channel not found for handle @${HANDLE}`);

  const uploadsId = channel.contentDetails?.relatedPlaylists?.uploads;
  let videos = [];
  if (uploadsId) {
    const playlist = await yt("playlistItems", {
      part: "snippet,contentDetails",
      playlistId: uploadsId,
      maxResults: "10"
    });
    const ids = (playlist.items || [])
      .map(x => x.contentDetails?.videoId)
      .filter(Boolean);
    if (ids.length) {
      const details = await yt("videos", {
        part: "snippet,statistics",
        id: ids.join(",")
      });
      videos = (details.items || []).map(v => ({
        id: v.id,
        title: v.snippet?.title || "",
        publishedAt: v.snippet?.publishedAt || null,
        url: `https://www.youtube.com/watch?v=${v.id}`,
        views: Number(v.statistics?.viewCount || 0),
        likes: Number(v.statistics?.likeCount || 0),
        comments: Number(v.statistics?.commentCount || 0)
      }));
    }
  }

  const output = {
    channel: {
      title: channel.snippet?.title || HANDLE,
      handle: `@${HANDLE}`,
      url: `https://www.youtube.com/@${HANDLE}`,
      subscribers: channel.statistics?.hiddenSubscriberCount ? null : Number(channel.statistics?.subscriberCount || 0),
      hiddenSubscriberCount: Boolean(channel.statistics?.hiddenSubscriberCount),
      views: Number(channel.statistics?.viewCount || 0),
      videoCount: Number(channel.statistics?.videoCount || 0),
      thumbnail: channel.snippet?.thumbnails?.high?.url || channel.snippet?.thumbnails?.default?.url || null
    },
    videos,
    updatedAt: new Date().toISOString(),
    note: "Public YouTube Data API statistics. Private YouTube Analytics data is not included."
  };

  await fs.writeFile(OUT, JSON.stringify(output, null, 2) + "\n");
  console.log(`Updated stats for ${output.channel.title}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
