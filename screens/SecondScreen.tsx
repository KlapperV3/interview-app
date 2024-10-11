// outsource dependencies
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export default function SecondScreen() {
  return (
    <>
      <View style={styles.container}>
        <Text style={styles.title}>This is the Second Screen</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    margin: 20,
    padding: 10,
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
