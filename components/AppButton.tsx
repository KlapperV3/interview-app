import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {LinearGradient} from 'expo-linear-gradient';

interface IAppButtonProps {
  onPress: () => void;
  title: string;
}

const AppButton = ({onPress, title}: IAppButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient
        colors={['#6402d3', '#ee352b']}
        start={{x: 1, y: 0}}
        end={{x: 0, y: 1}}
        style={styles.buttonContainer}>
        <Text style={styles.buttonText}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  buttonText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  buttonContainer: {
    paddingVertical: 18,
    paddingHorizontal: 30, 
    borderRadius: 6,
    marginBottom: 20,
  },
});
