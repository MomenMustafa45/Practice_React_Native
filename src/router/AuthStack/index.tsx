import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthRoutes, AuthStackParams } from './routes';
import { withSuspend } from '../../components/withSuspend/withSuspend';
import { Route } from '../types/Route';

const Stack = createNativeStackNavigator<AuthStackParams>();

const createRoutes = (_routes: Route<AuthStackParams>[]) => {
  return _routes.map(route => (
    <Stack.Screen
      key={route.name}
      name={route.name}
      component={withSuspend(React.lazy(route.component))}
      options={route.options || {}}
    />
  ));
};

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {createRoutes(AuthRoutes)}
    </Stack.Navigator>
  );
};

export default AuthStack;
