import { StyleSheet, View, TextInput, Text } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './src/screens/Home';
import Bookmarks from './src/screens/Bookmarks';
import Customrecipe from './src/screens/Customrecipe';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Stacknavigation from './src/components/Stacknavigation';
import BookmarkProvider from './src/components/BookmarkProvider';

const Tabs = createBottomTabNavigator();

const Screens = () => {
  return (
    <BookmarkProvider>
      <Tabs.Navigator
        screenOptions={({ route }) => ({
          headerStyle: {
            height: 90,
          },
          tabBarIcon: ({
            focused,
            color,
          }: {
            focused: boolean;
            color: string;
          }) => {
            let iconName: string;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Bookmarks') {
              iconName = focused ? 'bookmark' : 'bookmark-outline';
            } else {
              iconName = focused ? 'restaurant' : 'restaurant-outline';
            }

            return <Ionicons name={iconName} size={28} color={color} />;
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tabs.Screen
          name="Home"
          component={Home}
          options={{
            headerTitleAlign: 'left',
            headerStyle: {
              height: 130,
            },

            headerTitle: () => (
              <View style={styles.headerContainer}>
                {/* App Name */}
                <Text style={styles.appName}>NextByte</Text>

                {/* Search Bar */}
                {/* <View style={styles.searchBox}>
                  <Ionicons name="search" size={20} color="#888" />
                  <TextInput
                    placeholder="Search recipe..."
                    placeholderTextColor="#999"
                    style={styles.input}
                  />
                </View> */}
              </View>
            ),
          }}
        />

        <Tabs.Screen name="Bookmarks" component={Bookmarks} />
        <Tabs.Screen
          name="Recipe"
          component={Stacknavigation}
          options={{ headerShown: false }}
        />
      </Tabs.Navigator>
    </BookmarkProvider>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Screens />
    </NavigationContainer>
    // <SafeAreaView style={{ flex: 1 }}>
    //   <Text>App</Text>
    // </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  headerContainer: {
    // width: '100%',
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 40,
  },

  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2E7D32',
    marginBottom: 10,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
    width: '59%',
    elevation: 3,
  },

  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    color: '#000',
  },
});
