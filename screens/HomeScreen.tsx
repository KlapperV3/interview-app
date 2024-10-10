// outsource dependencies
import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';

// local dependencies
import CustomButton from "../components/CustomButton";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <CustomButton title="UP" onPress={() => {}} />
      <Text style={styles.counter}>0</Text>
      <CustomButton title="DOWN" onPress={() => {}} />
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
    margin: 20,
    padding: 10,
    borderWidth: 2,
    borderRadius: 10,
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
