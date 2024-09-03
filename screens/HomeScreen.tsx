import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Button, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { updateCount } from '../store/feature/counter/counterSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.counter.count);
  const navigation = useNavigation();

  const goSecondScreen = () => {
    navigation.navigate('SecondScreen');
  }

  return (
    <View style={styles.container}>
      <View style={styles.navContainer}>
        <TouchableOpacity style={styles.navItem} onPress={() => goSecondScreen()}>
          <Text style={{  }}>Second screen</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Products')}>
          <Text style={{  }}>Products screen</Text>
        </TouchableOpacity>
      </View>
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
    margin: 15,
  },
  navContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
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
  navItem: {
    borderBottomWidth: 1,
    borderColor: '#20232a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 70,
    marginTop: 15,
  },
});
