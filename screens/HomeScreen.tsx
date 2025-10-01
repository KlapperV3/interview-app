import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View} from 'react-native';
import AppButton from '../components/AppButton';
import {useAppSelector, useAppDispatch} from '../hooks/hooks';
import {decrement, increment} from '../store/feature/counter/counterSlice';
import {createStaticNavigation, useNavigation} from '@react-navigation/native';
import {Button} from '@react-navigation/elements';


export default function HomeScreen() {
  const count = useAppSelector(state => state.counter.value);
  const dispatch = useAppDispatch();

  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter App</Text>
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.AppButtonsContainer}>
        <AppButton title="UP" onPress={() => dispatch(increment())} />
        <AppButton title="DOWN" onPress={() => dispatch(decrement())} />
      </View>

      <Button onPress={() => navigation.navigate('Recipe')}>
        See recipe inspiration
      </Button>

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
  AppButtonsContainer: {
    flexDirection: 'row',
    gap: 40, // Espace entre les boutons
  },
});
