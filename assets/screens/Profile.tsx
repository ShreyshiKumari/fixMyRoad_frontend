import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';


export default function Profile({navigation}:any) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');

  return (
    <View style={styles.container}>

      
      <Text style={styles.back}>←</Text>

      
      <Text style={styles.title}>My Profile</Text>

    
      <Text style={styles.section}>Personal Details</Text>

      
      <Text style={styles.label}>Full Name</Text>
      <TextInput
        placeholder=""
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      
      <Text style={styles.label}>Gender</Text>

      <View style={styles.genderRow}>
        <TouchableOpacity onPress={() => setGender('Male')}>
          <Text style={gender === 'Male' ? styles.selected : styles.unselected}>
            ⭕ Male
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setGender('Female')}>
          <Text style={gender === 'Female' ? styles.selected : styles.unselected}>
            ⭕ Female
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setGender('Others')}>
          <Text style={gender === 'Others' ? styles.selected : styles.unselected}>
            ⭕ Others
          </Text>
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity style={styles.button}  onPress={() => navigation.navigate('Home')} >
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  back: {
    fontSize: 20,
    marginBottom: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },

  section: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 15,
  },

  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 5,
  },

  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    paddingVertical: 5,
  },

  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  selected: {
    color: '#3b82f6',
    fontWeight: '600',
  },

  unselected: {
    color: '#444',
  },

  button: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});