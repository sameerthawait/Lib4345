import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        if (!response.ok) throw new Error('Could not load posts');
        return response.json();
      })
      .then(data => setPosts(data))
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Post Titles</Text>
      {loading ? <ActivityIndicator size="large" /> : (
        <FlatList
          data={posts}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => <Text style={styles.item}>{item.id}. {item.title}</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, paddingTop: 55 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  item: { padding: 13, marginBottom: 8, backgroundColor: '#edf3fa', borderRadius: 7, fontSize: 15 },
});
