import React from 'react';
import HomeScreen from './screens/HomeScreen';
import RecipeScreen from './screens/RecipeScreen';
import {Provider} from 'react-redux';
import {store} from './store';
import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {StaticParamList} from '@react-navigation/native';

//Configure les différents écrans/pages et leurs options et notamment l'écran par défaut
const RootStack = createNativeStackNavigator({
  initialRouteName: 'Home',
  screens: {
    Home: {
      screen: HomeScreen,
      options: {
        title: 'Counter App',
      },
    },
    Recipe: {
      screen: RecipeScreen,
      options: {
        title: 'Recipe inspo',
      },
    },
  },
});

//retourne le navigateur créer dans un composant et le render dans App
const Navigation = createStaticNavigation(RootStack);

// Pour s'assurer du bon typage des routes passées en argument lors de la navigation
type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

const App = () => {
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
};
export default App;
