module.exports = {
  fetch(request) {
    const rest = new URL(request.url).searchParams.get('rest');
    return Response.json({ rest });
  },
};
