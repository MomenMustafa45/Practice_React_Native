import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

export type Route<T> = {
  name: keyof T;
  component: () => Promise<{ default: React.ComponentType<any> }>;
  options?: NativeStackNavigationOptions;
};
