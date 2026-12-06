import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/300?img=12' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Rahul Sharma</Text>
      <Text style={styles.info}>Roll No: 101</Text>
      <Text style={styles.info}>Course: B.Tech Computer Science</Text>
      <Text style={styles.info}>College: ABC College</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f2f6ff' },
  avatar: { width: 130, height: 130, borderRadius: 65, marginBottom: 20 },
  name: { fontSize: 25, fontWeight: 'bold', marginBottom: 12, color: '#183153' },
  info: { fontSize: 17, marginVertical: 5, color: '#333' },
});
