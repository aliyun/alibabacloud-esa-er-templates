export default {
  fetch() {
    return Response.json({ route: '/api', example: 'root index' });
  },
};
