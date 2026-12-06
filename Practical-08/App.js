import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Welcome to Home Screen</Text>
      <Button title="Go to Details" onPress={() => navigation.navigate('Details', { studentName: 'Rahul' })} />
    </View>
  );
}
function DetailsScreen({ route, navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Details Screen</Text>
      <Text style={styles.info}>Student: {route.params?.studentName}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { fontSize: 23, fontWeight: 'bold', marginBottom: 18 },
  info: { fontSize: 18, marginBottom: 18 },
});
