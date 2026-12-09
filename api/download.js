const { createClient } = require('@libsql/client');

function getClient() {
  return createClient({
    url: process.env.TURSO_URL,
    authToken: process.env.TURSO_DB_TOKEN,
  });
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'method' });
    return;
  }
  try {
    const client = getClient();
    const version = (req.body && req.body.version) || null;
    const file = (req.body && req.body.file === 'exe') ? 'exe' : 'ps1';
    const source = ((req.body && req.body.source) || 'web') + '-' + file;
    await client.execute({
      sql: "INSERT INTO events (kind, version, source) VALUES ('download', ?, ?)",
      args: [version, source],
    });
    const rs = await client.execute("SELECT COUNT(*) AS n FROM events WHERE kind = 'download'");
    res.status(200).json({ ok: true, downloads: Number(rs.rows[0].n), file: file });
  } catch (e) {
    res.status(200).json({ ok: false, downloads: 0 });
  }
};
