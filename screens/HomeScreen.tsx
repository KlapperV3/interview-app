import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Button, StyleSheet, Text, View} from 'react-native';
import AppButton from '../components/AppButton';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter App</Text>
      <Text style={styles.counter}>0</Text>
      <View style={styles.buttonContainer}>
        <AppButton title="UP" onPress={() => console.log('btn up pressed')} />
        <AppButton
          title="DOWN"
          onPress={() => console.log('button down pressed')}
        />
      </View>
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
  title: {
    fontWeight: 'bold',
    fontSize: 30,
    marginBottom: 20,
  },
  counter: {
    fontWeight: 'bold',
    fontSize: 30,
    marginBottom: 20,
    color: '#ee352b',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 40, // Espace entre les boutons
  },
});
