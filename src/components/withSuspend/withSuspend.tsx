import React, { Suspense, ComponentType } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { styles } from './styles';

export const withSuspend = <P extends object>(
  Component: ComponentType<P>,
): ComponentType<P> => {
  return (props: P) => (
    <Suspense
      fallback={
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      }
    >
      <Component {...props} />
    </Suspense>
  );
};
