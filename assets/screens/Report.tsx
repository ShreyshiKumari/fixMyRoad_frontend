import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image
} from 'react-native';

export default function Report({ navigation }: any) {
  const [desc, setDesc] = useState('');

  return (
    <View style={styles.container}>

  
      <View style={styles.header}>
        <Text style={styles.back}>← Back</Text>
        <Text style={styles.title}>Report Road Damage</Text>
      </View>

      
      <Text style={styles.label}>Upload Image</Text>

      <TouchableOpacity style={styles.uploadBox}>
        <Text style={styles.camera}>📷</Text>
        <Text>Add Photo</Text>
      </TouchableOpacity>

      
      <Text style={styles.label}>Location</Text>

      <TouchableOpacity style={styles.locationBox}>
        <Text>📍 Auto Detect GPS</Text>
      </TouchableOpacity>

      
      <Text style={styles.label}>Damage Type</Text>

      <View style={styles.dropdown}>
        <Text>Pothole / Cracks / Drain Damage ▼</Text>
      </View>

      
      <Text style={styles.label}>Description</Text>

      <TextInput
        placeholder="Write details about the issue"
        multiline
        value={desc}
        onChangeText={setDesc}
        style={styles.textarea}
      />

      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Detection')}
      >
        <Text style={styles.buttonText}>Submit Report</Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  back: {
    fontSize: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: '500',
  },

  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    padding: 30,
    alignItems: 'center',
    borderRadius: 10,
  },

  camera: {
    fontSize: 30,
    marginBottom: 5,
  },

  locationBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
  },

  textarea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 100,
    padding: 10,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});