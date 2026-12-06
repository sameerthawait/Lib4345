import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function StudentCard({ name, rollNo, course }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text>Roll No: {rollNo}</Text>
      <Text>Course: {course}</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <StudentCard name="Aarav Patel" rollNo="101" course="Computer Science" />
      <StudentCard name="Priya Shah" rollNo="102" course="Information Technology" />
      <StudentCard name="Rohan Mehta" rollNo="103" course="Electronics" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f5f5f5' },
  card: { padding: 18, marginVertical: 8, backgroundColor: 'white', borderRadius: 10, elevation: 3 },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, color: '#245' },
});
