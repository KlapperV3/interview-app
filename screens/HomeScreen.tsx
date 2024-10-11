import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import CustomButton from '../components/button';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <CustomButton label="UP" onPress={() => {}} backgroundColor='blue' />
      <Text style={styles.counter}>{'Current state is: 0'}</Text>
      <CustomButton label="DOWN" onPress={() => {}} backgroundColor='red' />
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
  counter: {
    fontSize: 24,
    color: 'green',
    fontStyle: 'italic',
    paddingVertical: 24,
  }
});
