import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import RecipePage from '../screens/RecipePage'
import RecipeInstruction from '../screens/RecipeInstruction'

export type Stackparams = {
    Videos : {response : string[]},
    Instructions : undefined,
}

const Stack = createNativeStackNavigator<Stackparams>()

const RecipeResnavigation = () => {
  return (
    <Stack.Navigator initialRouteName='Videos' screenOptions={{headerShown : false}}>
        <Stack.Screen name='Videos' component={RecipePage} />
        <Stack.Screen name='Instructions' component={RecipeInstruction} />
    </Stack.Navigator>
  )
}

export default RecipeResnavigation

const styles = StyleSheet.create({})