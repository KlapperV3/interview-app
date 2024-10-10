// outsource dependencies
import React from 'react';
import {store} from './store';
import {Provider} from 'react-redux';
import {StatusBar} from "expo-status-bar";
import {SafeAreaView, StyleSheet} from 'react-native';

// screens
import HomeScreen from './screens/HomeScreen';

const App = () => {
  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <HomeScreen />
      </SafeAreaView>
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
