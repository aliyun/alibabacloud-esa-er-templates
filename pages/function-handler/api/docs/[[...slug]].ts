export default {
  fetch(request: Request): Response {
    const slug = new URL(request.url).searchParams.get('slug');
    return Response.json({ slug });
  },
};
