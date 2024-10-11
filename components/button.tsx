import React from 'react';
import {Text, TouchableOpacity, StyleSheet} from 'react-native';

export type ButtonProps = {
  label: string;
  backgroundColor?: string;
  textColor?: string;
  onPress: () => void;
  disabled?: boolean;
};

const CustomButton: React.FC<ButtonProps> = ({ label, onPress, backgroundColor, textColor = 'white', disabled = false }) => {
  return (
    <TouchableOpacity  style={{...styles.buttonContainer, backgroundColor: disabled ? 'grey' : backgroundColor}} onPress={onPress} disabled={disabled}>
      <Text style={{...styles.buttonText, color: textColor}}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    display: 'flex',
    backgroundColor: 'bleu',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'stretch',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  }
});

export default CustomButton;
