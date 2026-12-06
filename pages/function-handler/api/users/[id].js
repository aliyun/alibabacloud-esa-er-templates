module.exports = (req, res) => {
  const id = new URL(req.url, 'http://localhost').searchParams.get('id');
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ user: id }));
};
