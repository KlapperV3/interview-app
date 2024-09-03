import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Button, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { updateCount } from '../store/feature/counter/counterSlice';
import { useDispatch, useSelector } from 'react-redux';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.counter.count);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.buttonUp} onPress={() => dispatch(updateCount(count+ 1))}>
        <Text style={{ color: '#fff' }}>Up</Text>
      </TouchableOpacity>
      <Text style={{ fontSize: 30, fontWeight: 'bold' }}>{count}</Text>
      <TouchableOpacity style={styles.buttonDown} onPress={() => dispatch(updateCount(count- 1))}>
        <Text style={{ color: '#fff' }}>Down</Text>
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
