import { StyleSheet, Text, View, Image, TouchableHighlight, Alert, useColorScheme, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

  const theme = useColorScheme()
  const isDarkMode = theme === 'dark';
  const bg = isDarkMode ? "black" : "white";
  const font = isDarkMode? styles.textCol :styles.text

  return (
    <SafeAreaView style={[styles.container, {backgroundColor : bg}]}>
      <ScrollView 
        contentContainerStyle={{gap:10}}
      >

        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View> 
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>      
        <View style= {{backgroundColor:"red", height:80, width:80}}></View>
        <View style= {{backgroundColor:"yellow", height:80, width:80}}></View>
        <View style= {{backgroundColor:"green", height:80, width:80}}></View>
      
      </ScrollView>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    padding: 10,
    gap: 10,
    flex:1,

  },
  text: {
    color : "black",
    fontWeight: 'bold',
    fontSize : 20,
  },
  textCol : {
    color : "white",
    fontWeight: 'bold',
    fontSize : 20,
  }
})