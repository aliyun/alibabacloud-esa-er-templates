function showMethod(request: Request): Response {
  return Response.json({ method: request.method });
}

export {
  showMethod as GET,
  showMethod as POST,
  showMethod as PUT,
  showMethod as PATCH,
  showMethod as DELETE,
};

export const HEAD = () => new Response(null, { status: 204 });

export function OPTIONS(): Response {
  return new Response(null, {
    status: 204,
    headers: { Allow: 'GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS' },
  });
}
