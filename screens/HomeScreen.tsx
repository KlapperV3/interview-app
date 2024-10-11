import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import CustomButton from '../components/button';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, selectCounterValue } from '../store/feature/counter/counterSlice';

export default function HomeScreen() {
  const counterValue = useSelector(selectCounterValue);
  const dispatch = useDispatch();

  return (
      <View style={styles.container}>
      <CustomButton label="UP" onPress={() => dispatch(increment())} backgroundColor='blue' />
      <Text style={styles.counter}>{`Current state is: ${counterValue}`}</Text>
      <CustomButton
        label="DOWN"
        backgroundColor='red'
        disabled={counterValue === 0}
        onPress={() => dispatch(decrement())} />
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
