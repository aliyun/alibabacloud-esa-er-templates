module.exports = (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ route: '/api/users', example: 'nested index' }));
};
