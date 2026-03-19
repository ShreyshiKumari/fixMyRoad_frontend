import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

export default function Login({ navigation }: any) {
  return (
    <View style={styles.container}>

      
      <Image
        source={require('../image/Logo1.jpg')}
        style={styles.logo}
      />

      <Text style={styles.title}>Login as Citizen</Text>

      
      <TouchableOpacity style={styles.socialBtn}>
        <Icon name="google" size={20} color="#DB4437" style={styles.icon} />
        <Text style={styles.text}>Sign in with Google</Text>
      </TouchableOpacity>

      
      <TouchableOpacity style={styles.socialBtn}>
        <Icon name="facebook" size={20} color="#3b5998" style={styles.icon} />
        <Text style={styles.text}>Sign in with Facebook</Text>
      </TouchableOpacity>

      
      <TouchableOpacity style={styles.socialBtn}>
        <Icon name="apple" size={20} color="#000" style={styles.icon} />
        <Text style={styles.text}>Sign in with Apple</Text>
      </TouchableOpacity>

    
      <View style={styles.orContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      
      <TouchableOpacity
        style={styles.phoneBtn}
        onPress={() => navigation.navigate('PhoneLogin')}
      >
        <Text style={styles.phoneText}>Login with phone number</Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 30,
    marginTop:20,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },

  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    padding: 15,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    backgroundColor: '#fff',
    elevation: 2,
  },

  icon: {
    marginRight: 15,
  },

  text: {
    fontSize: 15,
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '85%',
    marginVertical: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },

  orText: {
    marginHorizontal: 10,
    color: '#888',
  },

  phoneBtn: {
    width: '85%',
    padding: 15,
    borderRadius: 25,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
  },

  phoneText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});