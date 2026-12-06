import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Attendance</Text>
      <Text style={styles.count}>{attendance}</Text>
      <Button title="Mark Present" onPress={() => setAttendance(previous => previous + 1)} />
      <View style={{ height: 12 }} />
      <Button title="Reset Attendance" color="#c0392b" onPress={() => setAttendance(0)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  count: { fontSize: 54, color: '#16834a', marginBottom: 25, fontWeight: 'bold' },
});
