import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [name, setName] = useState('');

  const getName = async () => {
    try {
      const savedName = await AsyncStorage.getItem('studentName');
      setName(savedName || 'No saved name found');
    } catch (error) {
      setName('Unable to retrieve data');
    }
  };

  useEffect(() => { getName(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Retrieve Stored User Data</Text>
      <Text style={styles.result}>{name}</Text>
      <Button title="Load Saved Data" onPress={getName} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  result: { fontSize: 20, color: '#176b43' },
});
