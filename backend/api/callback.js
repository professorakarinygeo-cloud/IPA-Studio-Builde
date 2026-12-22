// Reserved endpoint. Reject all events until a reviewed integration is configured.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(503).json({ accepted: false, reason: 'integration_disabled', credited: false });
};
