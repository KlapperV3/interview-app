// outsource dependencies
import React from 'react';
import {store} from './store';
import {Provider} from 'react-redux';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaView, StyleSheet} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// local dependencies
import {ROUTE} from './constants';
import {RootStackParamList} from './navigationTypes';

// screens
import Product from "./screens/Product";
import HomeScreen from './screens/HomeScreen';
import ProductList from './screens/ProductList';

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <SafeAreaView style={styles.safeAreaContainer}>
          <Stack.Navigator
            initialRouteName={ROUTE.HOME}
            screenOptions={{
              headerTitleAlign: 'center',
              headerBackTitleVisible: false,
            }}>
            <Stack.Screen
              name={ROUTE.HOME}
              component={HomeScreen}
              options={{ title: 'Home' }}
            />
            <Stack.Screen
              component={ProductList}
              name={ROUTE.PRODUCT_LIST}
              options={{ title: 'Product List' }}
            />
            <Stack.Screen
              component={Product}
              name={ROUTE.PRODUCT}
              options={{ title: 'Product' }}
            />
          </Stack.Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </Provider>
  );
};
export default App;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
  }
})
