import React, { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function App() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);

  const getPost = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      if (!response.ok) throw new Error('Request failed');
      const data = await response.json();
      setPost(data);
    } catch (error) {
      setPost({ title: 'Unable to fetch data', body: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { getPost(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>REST API Response</Text>
      {loading ? <ActivityIndicator size="large" /> : post ? (
        <>
          <Text style={styles.title}>{post.title}</Text>
          <Text>{post.body}</Text>
        </>
      ) : <Text>No data available</Text>}
      <Button title="Refresh Data" onPress={getPost} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14 },
  heading: { fontSize: 24, fontWeight: 'bold' },
  title: { fontSize: 19, fontWeight: '600' },
});
