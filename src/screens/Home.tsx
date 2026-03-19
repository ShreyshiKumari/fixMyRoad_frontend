import { StyleSheet, Text, View,Button } from 'react-native'
import React from 'react'
import Profile from './Profile';
import { NativeStackView } from '@react-navigation/native-stack';


const Home = ({navigation}:) => {
  return (
    <View style={{width:"100%", height:"100%", justifyContent:"center", alignItems:"center"}}>
      <Text>Home</Text>
      <Button title='Profile' onPress={()=> navigation.navigate("Profile")}></Button>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})