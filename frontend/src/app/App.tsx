import { routeMap } from './routes';

export type AppBootstrap = {
  appName: string;
  routes: typeof routeMap;
};

export const appBootstrap: AppBootstrap = {
  appName: 'EAS Mobile',
  routes: routeMap,
};
