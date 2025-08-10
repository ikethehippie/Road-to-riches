export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const q = String(req.query.q || req.query.title || '').trim();
  if (!q) return res.status(400).json({ error: 'Missing q' });

  // Generate predictable mock prices based on query hash (so same item stays similar)
  const seed = Array.from(q).reduce((a,c)=> (a*31 + c.charCodeAt(0))>>>0, 0);
  function rnd(n){ // deterministic pseudo-random
    return ((seed ^ (n*2654435761>>>0)) % 97) / 97;
  }
  const base = 80 + Math.floor(rnd(1)*120); // 80..200
  const prices = Array.from({length: 8}, (_,i)=> Math.round((base + rnd(i+2)*20 - 10)*100)/100);

  return res.status(200).json({ prices });
}