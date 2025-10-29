// api/instagram.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const token = process.env.IG_ACCESS_TOKEN; // store your access token in Vercel env variables
    const limit = 6; // number of posts to fetch
    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url&access_token=${token}&limit=${limit}`;
    
    const r = await fetch(url);
    const data = await r.json();

    if (!data.data) throw new Error('No data returned from Instagram');

    // Format posts
    const results = data.data.map(post => ({
      id: post.id,
      type: post.media_type,
      thumbnail: post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
      link: post.permalink,
      caption: post.caption || ''
    }));

    res.status(200).json({ success: true, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
}
