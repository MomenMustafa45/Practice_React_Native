import { Route } from '../types/Route';

export type SettingStackProps = {
  profile: undefined;
  edit: undefined;
  terms: undefined;
};

export const routes: Route<SettingStackProps>[] = [
  {
    name: 'profile',
    component: () => import('../../features/Settings/Profile/Profile'),
  },
  {
    name: 'edit',
    component: () => import('../../features/Settings/Edit/Edit'),
  },
  {
    name: 'terms',
    component: () => import('../../features/Settings/Terms/Terms'),
  },
];
