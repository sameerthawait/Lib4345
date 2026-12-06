import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [input, setInput] = useState('');
  const [display, setDisplay] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>User Input Application</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={input}
        onChangeText={setInput}
      />
      <Button title="Display Name" onPress={() => setDisplay(input.trim())} />
      {display !== '' && <Text style={styles.result}>Hello, {display}!</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  heading: { fontSize: 23, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#888', borderRadius: 8, padding: 12, marginBottom: 16 },
  result: { fontSize: 21, marginTop: 22, textAlign: 'center', color: '#167347' },
});
