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
      <Text>0</Text>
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
});
