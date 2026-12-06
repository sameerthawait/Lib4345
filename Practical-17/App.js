import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);

  if (!permission) return <View style={styles.container}><Text>Checking camera permission...</Text></View>;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Camera Permission Required</Text>
        <Text style={styles.info}>Allow this app to use your device camera.</Text>
        <Button title="Grant Camera Permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Camera Permission Granted</Text>
      <Text style={styles.info}>The application can now access the camera.</Text>
      <Button title={showCamera ? 'Hide Camera' : 'Open Camera'} onPress={() => setShowCamera(value => !value)} />
      {showCamera && <CameraView style={styles.camera} facing="back" />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 15 },
  heading: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  info: { fontSize: 16, textAlign: 'center' },
  camera: { width: '100%', height: 300, marginTop: 10 },
});
