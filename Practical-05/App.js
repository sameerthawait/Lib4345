import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const courses = ['React Native', 'JavaScript', 'Python', 'Database Management', 'Computer Networks', 'Operating Systems'];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Courses</Text>
      <ScrollView>
        {courses.map((course, index) => (
          <View key={course} style={styles.item}>
            <Text style={styles.course}>{index + 1}. {course}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f4f7fb' },
  heading: { fontSize: 25, fontWeight: 'bold', marginBottom: 18 },
  item: { padding: 18, marginBottom: 10, backgroundColor: 'white', borderRadius: 8 },
  course: { fontSize: 17 },
});
