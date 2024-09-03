import React from 'react';
import HomeScreen from './screens/HomeScreen';
import {Provider} from 'react-redux';
import {store} from './store';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SecondScreen from './screens/SecondScreen';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="SecondScreen" component={SecondScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};
export default App;
