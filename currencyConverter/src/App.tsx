import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { currencyByRupee } from './constants'
import Currencybtn from './Currencybtn'
import Snackbar from 'react-native-snackbar'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

  const [inputValue, setInputValue] = useState('')
  const [resultValue, setResultValue] = useState('')
  const [targetCurrency, setTargetCurrency] = useState('')

  const buttonPressed = (targetValue : Currency) => {
      if(!inputValue){
        return Snackbar.show({
          text: "Enter a Value to Convert",
          backgroundColor: "gray",
          textColor: "#000000"
        })
      }

      const inputAmount = parseFloat(inputValue)
      if(!isNaN(inputAmount)){
        const convertedValue = inputAmount * Number(targetValue.value)
        const result = `${targetValue.symbol} ${convertedValue.toFixed(2)}`
        setResultValue(result)
        setTargetCurrency(String(targetValue.name))
      }else{
        return Snackbar.show({
          text: "Not a valid number to Convert",
          backgroundColor: "gray",
          textColor: "#000000"
        })
      }
  }

  return (
    <SafeAreaView>
      <View>
        <TextInput 
          maxLength={14}
          value={inputValue}
          onChangeText={setInputValue}
          keyboardType='number-pad'
          placeholder='Enter the currency in rupees'
        />
      </View>
      {resultValue && (
        <Text>{resultValue}</Text>
      )}
      <FlatList 
        numColumns={3}
        data={currencyByRupee}
        keyExtractor={item => item.name}
        renderItem={({item}) => (
          <Pressable onPress={() => buttonPressed(item)}>
            <Currencybtn {...item}/>
          </Pressable>
        )}
      />
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({})