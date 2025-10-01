import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, View} from 'react-native';
import { CounterButton, CounterText } from '../components';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <CounterButton title="UP" onPress={() => {}} />
      <CounterText>0</CounterText>
      <CounterButton title="DOWN" onPress={() => {}} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
