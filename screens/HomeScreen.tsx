import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import CustomButton from '../components/button';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, selectCounterValue } from '../store/feature/counter/counterSlice';
import { Routes } from '../routes';
import { NativeStackNavigatorProps } from 'react-native-screens/lib/typescript/native-stack/types';


export default function HomeScreen({navigation}: Readonly<{ navigation: NativeStackNavigatorProps }>) {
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
      <View style={styles.emptyBlock}></View>
      <CustomButton
        label="Go to second screen"
        backgroundColor='green'
        onPress={() => navigation.navigate(Routes.secondScreen)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
  },
  counter: {
    fontSize: 24,
    color: 'green',
    fontStyle: 'italic',
    paddingVertical: 24,
  },
  emptyBlock: {
    height: 50,
  }
});
