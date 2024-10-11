import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';

export type ButtonProps = {
  label: string;
  backgroundColor?: string;
  textColor?: string;
  onPress: () => void;
  disabled?: boolean;
};

const CustomButton: React.FC<ButtonProps> = ({ label, onPress, backgroundColor, textColor = 'white', disabled = false }) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={{...styles.buttonContainer, backgroundColor: disabled ? 'grey' : backgroundColor}}>
        <Text style={{...styles.buttonText, color: textColor}}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    display: 'flex',
    width: 200,
    backgroundColor: 'bleu',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  }
});

export default CustomButton;
