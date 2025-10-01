import React from 'react';
import HomeScreen from './screens/HomeScreen';
import {Provider} from 'react-redux';
import {store} from './store';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ApiScreen from './screens/ApiScreen';
import {NavigationContainer} from '@react-navigation/native';
import { RootStackParamList } from './types/navigation';

const RootStack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootStack.Navigator initialRouteName="Home">
          <RootStack.Screen
            name="Home"
            component={HomeScreen}
            options={{headerShown: false}}
          />
          <RootStack.Screen
            name="Api"
            component={ApiScreen}
            options={{
              headerTintColor: 'white',
              headerStyle: {backgroundColor: '#7b3591'},
              headerTitleStyle: {fontWeight: 'bold'},
              title: 'API Fetcher',
            }}
          />
        </RootStack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};
export default App;
