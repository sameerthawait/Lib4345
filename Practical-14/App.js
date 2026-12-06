import React, { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError('Failed to load data. Check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>API Loading and Error Handling</Text>
      {loading && <ActivityIndicator size="large" />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {data && !loading && <Text style={styles.body}>Title: {data.title}{'\n\n'}{data.body}</Text>}
      <Button title="Retry" onPress={loadData} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  heading: { fontSize: 22, fontWeight: 'bold' },
  error: { color: '#c0392b', fontSize: 16 },
  body: { fontSize: 17, lineHeight: 25 },
});
