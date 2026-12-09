// Redirige al asset del ultimo release de GitHub (SHADOWIEX.exe portable)
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.redirect(302, 'https://github.com/WalterShadow2001/shadowiex/releases/latest/download/SHADOWIEX.exe');
};
