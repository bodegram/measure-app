import React, { useState, useRef } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { ViroARSceneNavigator } from '@reactvision/react-viro';


// Small wrapper scene is defined inline below via initialScene prop


export default function ARMeasureScreen({ route, navigation }) {
    const { job, onSave } = route.params || {};
    const navRef = useRef();


    const handleMeasured = (pane) => {
        // pane: { widthMm, heightMm, photoUri, points }
        // send back to JobDetailScreen via onSave callback and goBack
        if (onSave) onSave({ panes: [pane] });
        Alert.alert('Measured', `W: ${pane.widthMm.toFixed(1)}mm`);
        navigation.goBack();
    }


    return (
        <View style={{ flex: 1 }}>
            <ViroARSceneNavigator
                ref={navRef}
                initialScene={{
                    scene: (props) => (
                        // ARScene component - simplified inline
                        require('../ar/ARScene').default({ onMeasured: handleMeasured })
                    )
                }}
                style={{ flex: 1 }}
            />
        </View>
    );
}