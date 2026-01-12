import React, { lazy, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { withSuspend } from '../components/withSuspend/withSuspend';

const AuthStack = lazy(() => import('./AuthStack/index'));
const BottomTabs = lazy(() => import('./RootTab/RootTab'));

const SuspendedAuthStack = withSuspend(AuthStack);
const SuspendedBottomTabs = withSuspend(BottomTabs);

const AppNavigation = () => {
  const [userLogged] = useState(false);

  return (
    <NavigationContainer>
      <>{userLogged ? <SuspendedBottomTabs /> : <SuspendedAuthStack />}</>
    </NavigationContainer>
  );
};

export default AppNavigation;
