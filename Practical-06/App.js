import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState({ ReactNative: 0, JavaScript: 0 });

  const markPresent = (course) => {
    setAttendance(current => ({ ...current, [course]: current[course] + 1 }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Course Attendance</Text>
      <View style={styles.card}>
        <Text style={styles.course}>React Native: {attendance.ReactNative}</Text>
        <Button title="Mark Present" onPress={() => markPresent('ReactNative')} />
      </View>
      <View style={styles.card}>
        <Text style={styles.course}>JavaScript: {attendance.JavaScript}</Text>
        <Button title="Mark Present" onPress={() => markPresent('JavaScript')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 22 },
  heading: { fontSize: 25, fontWeight: 'bold', textAlign: 'center', marginBottom: 25 },
  card: { padding: 20, marginVertical: 10, borderRadius: 10, backgroundColor: '#eef4ff' },
  course: { fontSize: 19, marginBottom: 14, fontWeight: '600' },
});
