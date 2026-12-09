const { createClient } = require('@libsql/client');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  try {
    const client = createClient({
      url: process.env.TURSO_URL,
      authToken: process.env.TURSO_DB_TOKEN,
    });
    const rs = await client.execute("SELECT COUNT(*) AS n FROM events WHERE kind = 'download'");
    const last = await client.execute("SELECT created_at FROM events WHERE kind = 'download' ORDER BY id DESC LIMIT 1");
    const ver = await client.execute("SELECT value FROM meta WHERE key = 'latest_version'");
    res.status(200).json({
      downloads: Number(rs.rows[0].n),
      last: last.rows[0] ? last.rows[0].created_at : null,
      version: ver.rows[0] ? ver.rows[0].value : null,
    });
  } catch (e) {
    res.status(200).json({ downloads: 0, last: null, version: null, error: 'db' });
  }
};
