import { Route } from '../types/Route';

export type HomeStackProps = {
  details: undefined;
  favourite: undefined;
  home: undefined;
};

export const routes: Route<HomeStackProps>[] = [
  {
    name: 'home',
    component: () => import('../../features/Home/Home/Home'),
  },
  {
    name: 'details',
    component: () => import('../../features/Home/Details/Details'),
  },
  {
    name: 'favourite',
    component: () => import('../../features/Home/Favourite/Favourite'),
  },
];
