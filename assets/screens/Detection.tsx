import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

export default function Detection({ navigation }: any) {
  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.back}>← Back</Text>
        <Text style={styles.title}>AI Detection Result</Text>
      </View>

      
      <Text style={styles.label}>Uploaded Image</Text>

      <Image
        source={require('../image/Pothole.jpg')} 
        style={styles.image}
      />

      
      <Text style={styles.section}>Detection Result</Text>

      <Text style={styles.text}>Damage Type: <Text style={styles.bold}>Pothole</Text></Text>
      <Text style={styles.text}>Severity: <Text style={styles.high}>High</Text></Text>
      <Text style={styles.text}>Confidence: <Text style={styles.bold}>92%</Text></Text>

      
      <Text style={styles.section}>Suggested Action</Text>
      <Text style={styles.text}>Report to Municipality</Text>

      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Confirm & Submit Complaint</Text>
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
    fontWeight: '500',
    marginBottom: 10,
  },

  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 15,
  },

  section: {
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
  },

  text: {
    marginBottom: 5,
  },

  bold: {
    fontWeight: '600',
  },

  high: {
    color: 'red',
    fontWeight: '600',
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