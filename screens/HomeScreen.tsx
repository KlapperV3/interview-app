// screens/HomeScreen.tsx
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../store/feature/counter/counterSlice';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { RootState } from '../store'; 

interface HomeProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeProps> = ({ navigation }) => {
  const counter = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <CustomButton title="UP" onPress={() => dispatch(increment())} />
      <Text style={styles.counterText}>{counter}</Text>
      <CustomButton title="DOWN" onPress={() => dispatch(decrement())} />
      <TouchableOpacity onPress={() => navigation.navigate('Second')}>
        <Text style={styles.link}>Go to Second Screen</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
};

const CustomButton: React.FC<{ title: string; onPress: () => void }> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  link: {
    fontSize: 16,
    color: 'blue',
    marginTop: 20,
  },
});

export default HomeScreen;
