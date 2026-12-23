import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('ssg', 'routes/ssg.tsx'),
  route('isr', 'routes/isr.tsx'),
  route('ssr', 'routes/ssr.tsx'),
  route('streaming', 'routes/streaming.tsx'),
  route('api-demo', 'routes/api-demo.tsx'),
  route('actions', 'routes/actions.tsx'),
  route('api/time', 'routes/api.time.ts'),
  route('api/echo', 'routes/api.echo.ts'),
] satisfies RouteConfig;
