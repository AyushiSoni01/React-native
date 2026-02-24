import {
  FlatList,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Skeletonloading from '../components/Skeletonloading';
import {
  fetchRecipeVideo,
  fetchRecipeVideos,
  RecipeVideo,
} from '../api/youtubeapi';
import { recipes, mockVideos } from '../recipeList';
import VideoComponent from '../components/VideoComponent';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState<RecipeVideo[]>([]);

  useEffect(() => {
    const loadVideos = async () => {
      setLoading(true);
      // const result = await fetchRecipeVideos(recipes);
      // setVideos(result);
      // console.log(result);
      setVideos(mockVideos);
      setLoading(false);
    };

    loadVideos();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>Trending Recipes</Text>

        {loading ? (
          <ScrollView
            contentContainerStyle={{
              paddingBottom: 60,
              justifyContent: 'center',
            }}
            showsVerticalScrollIndicator={false}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Skeletonloading key={idx} loading />
            ))}
          </ScrollView>
        ) : (
          <VideoComponent videos={videos}/>
        )}

    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  logo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827', // dark slate
    letterSpacing: 0.8,
    marginBottom: 15,
  },
  container: {
    paddingHorizontal: 26,
  },
  

});
