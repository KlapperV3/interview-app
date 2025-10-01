import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, View} from 'react-native';
import { CounterButton, CounterText } from '../components';
import { incremented, decremented, RootState } from '../store';
import { useDispatch, useSelector } from 'react-redux';

export default function HomeScreen() {
  const counterValue = useSelector((state : RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <CounterButton title="UP" onPress={() => dispatch(incremented())} />
      <CounterText>{counterValue}</CounterText>
      <CounterButton title="DOWN" onPress={() => dispatch(decremented())} />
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
