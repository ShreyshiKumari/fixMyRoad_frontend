import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

export default function PhoneLogin({ navigation }: any) {
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.container}>

    
      <Image
        source={require('../image/Logo1.jpg')}
        style={styles.logo}
      />

      <Text style={styles.title}>Login with Phone Number</Text>

      
      <View style={styles.inputBox}>
        <Text style={styles.code}>+91</Text>
        <TextInput
          placeholder="Enter phone number"
          keyboardType="numeric"
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
        />
        {phone.length === 10 && <Text style={styles.tick}>✔</Text>}
      </View>

      
      <View style={styles.checkboxRow}>
        <Text style={styles.checkbox}>☑</Text>
        <Text style={styles.checkboxText}>Keep me signed in</Text>
      </View>

      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('OTP',{phone})}
      >
        <Text style={styles.buttonText}>Get OTP</Text>
      </TouchableOpacity>

  
      <View style={styles.orContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>or sign in with</Text>
        <View style={styles.line} />
      </View>

    
      <TouchableOpacity style={styles.googleBtn}>
        <Text style={styles.googleText}>G  Sign in with Google</Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 50,
  },

  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  code: {
    marginRight: 10,
    fontSize: 16,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },

  tick: {
    color: 'green',
    fontSize: 16,
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    marginBottom: 20,
  },

  checkbox: {
    marginRight: 10,
    fontSize: 16,
  },

  checkboxText: {
    fontSize: 14,
    color: '#555',
  },

  button: {
    width: '85%',
    padding: 15,
    borderRadius: 25,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    marginVertical: 15,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },

  orText: {
    marginHorizontal: 10,
    color: '#888',
    fontSize: 12,
  },

  googleBtn: {
    width: '85%',
    padding: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },

  googleText: {
    fontSize: 14,
  },
});