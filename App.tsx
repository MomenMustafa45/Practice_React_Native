import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppNavigation from './src/router';
import { useEffect, useState } from 'react';

function App() {
  const [x, setX] = useState(0);

  const printX = () => {
    console.log(x);
  };

  useEffect(() => {
    setInterval(() => {
      printX();
      setX(x + 1);
    }, 1000);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <AppNavigation />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
