import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function OTP({ navigation ,route }: any) {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(50);
  const [active, setActive] = useState(false);
  const {phone}=route.params;

  
  useEffect(() => {
    let interval: any;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setActive(true); 
    }

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const handleResend = () => {
    setTimer(50);
    setActive(false);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Verify Phone Number</Text>

      <Text style={styles.subtitle}>
        Enter the four digit code sent to:
      </Text>

      <Text style={styles.phone}>+91 {phone}</Text>

      
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpBox}
            maxLength={1}
            keyboardType="numeric"
            value={digit}
            onChangeText={(val) => handleChange(val, index)}
          />
        ))}
      </View>

    
      {active ? (
        <TouchableOpacity onPress={handleResend}>
          <Text style={styles.resendActive}>Resend Code</Text>
        </TouchableOpacity>
      ) : (
        <Text style={styles.resend}>
          Resend Code in 00:{timer < 10 ? `0${timer}` : timer}
        </Text>
      )}

      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.buttonText}>Submit</Text>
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
    marginBottom: 10,
  },

  subtitle: {
    color: '#666',
    marginBottom: 5,
  },

  phone: {
    fontWeight: '500',
    marginBottom: 20,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  otpBox: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 18,
  },

  resend: {
    textAlign: 'center',
    color: '#888',
    marginBottom: 30,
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
  resendActive:{
    textAlign:'center',
    color:'#3b82f6',
    marginBottom:20,
    fontWeight:'600',

  },
  
});