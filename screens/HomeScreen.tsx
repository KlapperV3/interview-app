import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Button, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.buttonUp}>
        <Text style={{ color: '#fff' }}>Up</Text>
      </TouchableOpacity>
      <Text style={{ fontSize: 30, fontWeight: 'bold' }}>0</Text>
      <TouchableOpacity style={styles.buttonDown}>
        <Text style={{ color: '#fff' }}>Up</Text>
      </TouchableOpacity>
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
    margin: 15,
  },
  buttonUp: {
    backgroundColor: '#f43f5e',
    paddingVertical: 15,
    paddingHorizontal: 100,
    borderRadius: 50,
    margin: 15,
  },
  buttonDown: {
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    paddingHorizontal: 100,
    borderRadius: 50,
    margin: 15,
  },
});
