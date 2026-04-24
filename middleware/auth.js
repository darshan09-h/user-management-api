function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (token === 'secret-token') {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}
module.exports = auth;
