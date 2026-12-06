import React, { useRef, useState } from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState(null);
  const cameraRef = useRef(null);

  if (!permission) return <View style={styles.container}><Text>Checking camera permission...</Text></View>;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Camera access is needed</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync();
    setPhotoUri(photo.uri);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Capture a Photograph</Text>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <Button title="Take Picture" onPress={takePhoto} />
      {photoUri && (
        <>
          <Text style={styles.label}>Captured Image:</Text>
          <Image source={{ uri: photoUri }} style={styles.photo} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 45, alignItems: 'center', gap: 10 },
  heading: { fontSize: 22, fontWeight: 'bold' },
  camera: { width: '100%', height: 280, borderRadius: 12, overflow: 'hidden' },
  label: { fontSize: 17, fontWeight: '600' },
  photo: { width: 180, height: 180, borderRadius: 10 },
});
