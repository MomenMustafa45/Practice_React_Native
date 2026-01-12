import { Platform } from 'react-native';
import { Route } from '../types/Route';

export type AuthStackParams = {
  login: undefined;
  register: undefined;
  welcome: undefined;
  resetPassword: undefined;
};

export const AuthRoutes: Route<AuthStackParams>[] = [
  {
    name: 'welcome',
    component: () => import('../../features/Auth/Welcome/Welcome'),
    options: { title: 'Welcome' },
  },
  {
    name: 'login',
    component: () => import('../../features/Auth/Login/Login'),
    options: {
      title: 'Login',
      sheetGrabberVisible: true,
      presentation: 'formSheet',
      sheetAllowedDetents: [0.45, 0.8, 1],
      contentStyle: {
        backgroundColor:
          Platform.OS === 'android' ? 'transparent' : '#000000b1',
      },
    },
  },
  {
    name: 'register',
    component: () => import('../../features/Auth/Login/Login'),
    options: { title: 'Login' },
  },
];
