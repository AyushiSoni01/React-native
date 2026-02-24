import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from 'react-native'
import React, { PropsWithChildren, useState } from 'react'
import  {SafeAreaView} from 'react-native-safe-area-context'
import {trigger} from 'react-native-haptic-feedback'

import DiceOne from './assets/one.png'
import DiceTwo from './assets/two.png'
import DiceThree from './assets/three.png'
import DiceFour from './assets/four.png'
import DiceFive from './assets/five.png'
import DiceSix from './assets/six.png'

type DiceProps = PropsWithChildren<{
  imageurl: ImageSourcePropType
}>

const Dice = ({ imageurl }: DiceProps) => {
  return (
    <View style={styles.diceContainer}>
      <Image source={imageurl} style={styles.diceImage} />
    </View>
  )
}

const options = {
  ignoreAndroidSystemSettings : false,
};

const App = () => {
  const [dice, setDice] = useState<ImageSourcePropType>(DiceOne)

  const onRollDice = () => {
    const number = Math.floor(Math.random() * 6) + 1

    switch (number) {
      case 1:
        setDice(DiceOne)
        break
      case 2:
        setDice(DiceTwo)
        break
      case 3:
        setDice(DiceThree)
        break
      case 4:
        setDice(DiceFour)
        break
      case 5:
        setDice(DiceFive)
        break
      case 6:
        setDice(DiceSix)
        break
      default:
        setDice(DiceOne)
    }

    trigger('impactMedium', options)
  }

  return (
    <SafeAreaView style={styles.container}>
      <Dice imageurl={dice} />

      <Pressable style={styles.button} onPress={onRollDice}>
        <Text style={styles.buttonText}>Roll the Dice 🎲</Text>
      </Pressable>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B132B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceContainer: {
    marginBottom: 40,
  },
  diceImage: {
    width: 200,
    height: 200,
  },
  button: {
    backgroundColor: '#5BC0BE',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
  },
})
