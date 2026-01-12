import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackProps, routes } from './routes';
import { withSuspend } from '../../components/withSuspend/withSuspend';
import { Route } from '../types/Route';

const Stack = createNativeStackNavigator<HomeStackProps>();

const createRoutes = (_routes: Route<HomeStackProps>[]) => {
  return _routes.map(route => (
    <Stack.Screen
      key={route.name}
      name={route.name}
      component={withSuspend(React.lazy(route.component))}
      options={route.options || {}}
    />
  ));
};

const HomeStack = () => {
  return <Stack.Navigator>{createRoutes(routes)}</Stack.Navigator>;
};

export default HomeStack;
