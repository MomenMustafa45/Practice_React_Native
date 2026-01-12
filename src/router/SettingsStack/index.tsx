import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { routes, SettingStackProps } from './routes';
import { withSuspend } from '../../components/withSuspend/withSuspend';
import { Route } from '../types/Route';

const Stack = createNativeStackNavigator<SettingStackProps>();

const createRoutes = (_routes: Route<SettingStackProps>[]) => {
  return _routes.map(route => (
    <Stack.Screen
      key={route.name}
      name={route.name}
      component={withSuspend(React.lazy(route.component))}
      options={route.options || {}}
    />
  ));
};

const SettingsStack = () => {
  return <Stack.Navigator>{createRoutes(routes)}</Stack.Navigator>;
};

export default SettingsStack;
