import React, { useRef } from 'react';
import { View, Text, Animated, Button, StyleSheet } from 'react-native';

export default function App() {
  const scale = useRef(new Animated.Value(0.5)).current;

  const playAnimation = () => {
    scale.setValue(0.5);
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, { transform: [{ scale }] }]}>
        <Text style={styles.text}>Animated!</Text>
      </Animated.View>
      <Button title="Play Animation" onPress={playAnimation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 30 },
  box: { width: 180, height: 120, backgroundColor: '#1c8c65', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  text: { color: 'white', fontSize: 22, fontWeight: 'bold' },
});
