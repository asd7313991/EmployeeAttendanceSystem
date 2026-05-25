import { routeMap } from './routes';

export type NavigationConfig = {
  initialRoute: (typeof routeMap)[keyof typeof routeMap];
};

export const navigationConfig: NavigationConfig = {
  initialRoute: routeMap.auth,
};
