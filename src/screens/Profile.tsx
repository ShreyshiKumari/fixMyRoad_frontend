import { StyleSheet, Text, View,Button,SafeAreaView } from 'react-native'
import React from 'react'

const Profile = ({navigation}:any) => {
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Text style={{fontSize:20, marginBottom:20}}>Profile</Text>
<Button title='Search' onPress={()=> navigation.navigate("Search")}></Button>
    </View>
  );
};

export default Profile

const styles = StyleSheet.create({})