import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";


type Props = {
    title : string;
    onPress : () => void;
    style? : ViewStyle;
};


const CounterButton = ({
    title, onPress, style
} : Props ) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
)


const styles = StyleSheet.create({
    button : {
        backgroundColor : '#7b3591',
        padding : 10,
        minWidth : 100,
        alignItems : 'center',
        borderRadius : 16,
        margin : 10
    },
    text : {
        color : 'rgb(240,240,240)',
        fontSize : 20,
        fontWeight : 'bold'
    }
});

export default CounterButton;