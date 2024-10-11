/*
 * I decided to create a reusable CustomButton component to avoid code duplication.
 * The separate components folder helps to structure the code and makes the project more scalable.
 * I decided not to use the default Button component because it renders differently on iOS and Android.
 * By using TouchableOpacity, I can provide a consistent design across platforms and have more flexibility with customization.
 */

import React from 'react';
import {TouchableOpacity, Text, StyleSheet, GestureResponderEvent} from 'react-native';

interface CustomButtonProps {
    title: string;
    onPress: (event: GestureResponderEvent) => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress }) => {
    return (
        <TouchableOpacity
          onPress={onPress}
          style={styles.button}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        flexShrink: 1,
        width: '100%',
        backgroundColor: '#3498db',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});

export default React.memo(CustomButton);
