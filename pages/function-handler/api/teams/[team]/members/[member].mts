export function GET(request: Request): Response {
  const { searchParams } = new URL(request.url);
  return Response.json({
    team: searchParams.get('team'),
    member: searchParams.get('member'),
  });
}
