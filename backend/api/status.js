module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ service: 'PiriMoney', mode: 'demo', adsEnabled: false, cashEnabled: false });
};
