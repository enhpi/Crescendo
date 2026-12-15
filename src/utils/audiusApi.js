// audius api - fetch random trending track
export async function fetchAudiusRandomTrack() {
  const hostRes = await fetch('https://api.audius.co');
  if (!hostRes.ok) throw new Error('Failed to fetch Audius hosts');
  const hostData = await hostRes.json();
  const hosts = hostData?.data || [];
  if (!hosts.length) throw new Error('No Audius hosts available');

  const host = hosts[Math.floor(Math.random() * hosts.length)];
  const tracksRes = await fetch(`${host}/v1/tracks/trending?limit=50&app_name=crescendo`);
  if (!tracksRes.ok) throw new Error('Failed to fetch trending tracks');
  const tracksData = await tracksRes.json();
  const tracks = (tracksData?.data || []).filter(t => t.id && t.title);
  if (!tracks.length) throw new Error('No tracks found');

  const pick = tracks[Math.floor(Math.random() * tracks.length)];
  return {
    id: pick.id,
    title: pick.title,
    artist: pick.user?.name || pick.user?.handle || 'Unknown Artist',
    duration: pick.duration || 0,
    preview: `${host}/v1/tracks/${pick.id}/stream?app_name=crescendo`
  };
}
