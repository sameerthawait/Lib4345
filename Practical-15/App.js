import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [name, setName] = useState('');

  const saveName = async () => {
    try {
      await AsyncStorage.setItem('studentName', name);
      Alert.alert('Success', 'Preference saved locally.');
    } catch (error) {
      Alert.alert('Error', 'Could not save preference.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Save User Preference</Text>
      <TextInput style={styles.input} placeholder="Enter your name" value={name} onChangeText={setName} />
      <Button title="Save Preference" onPress={saveName} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 18 },
  heading: { fontSize: 23, fontWeight: 'bold', textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#888', borderRadius: 8, padding: 12 },
});
