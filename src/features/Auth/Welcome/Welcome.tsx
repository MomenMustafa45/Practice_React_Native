import { View, Text, Button } from 'react-native';
import React, { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParams } from '../../../router/AuthStack/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const Welcome = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParams, 'welcome'>>();
  const [state, setState] = useState('momen');

  let someValue = 'ahmed';

  let refValue = useRef(0);

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Text>Welcome</Text>
      <Button
        title="go to login"
        onPress={() => {
          navigation.navigate('login');
        }}
      />
    </View>
  );
};

export default Welcome;
