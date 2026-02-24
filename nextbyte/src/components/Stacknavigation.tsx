import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Customrecipe from '../screens/Customrecipe'
import RecipePage from '../screens/RecipePage'
import RecipeResnavigation from './RecipeResnavigation'
import { NavigatorScreenParams } from '@react-navigation/native'
import { Stackparams } from './RecipeResnavigation'

export type RecipeStackParamList = {
  Recipes: undefined;
  RecipeResult: NavigatorScreenParams<Stackparams>;
};


const Stack = createNativeStackNavigator<RecipeStackParamList>()

export default function Stacknavigation() {
    return(
        <Stack.Navigator initialRouteName='Recipes'>
            <Stack.Screen  name='Recipes' component={Customrecipe}/>
            <Stack.Screen name='RecipeResult' component={RecipeResnavigation}/>
        </Stack.Navigator>
    )
}