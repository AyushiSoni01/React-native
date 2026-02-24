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
import React, { useContext, useState } from 'react';
import { RecipeVideo } from '../api/youtubeapi';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BookmarkProvider, { BookmarkContext } from './BookmarkProvider';

const VideoComponent = ({ videos }: { videos: RecipeVideo[] }) => {
  const context = useContext(BookmarkContext);
  // console.log('context' ,context);

  return (
    <FlatList
      data={videos}
      keyExtractor={item => item.videoId}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => {
        const isSaved = context?.bookmarks.some(
          v => v.videoId === item.videoId,
        );

        return (
          <Pressable
            style={styles.card}
            onPress={() =>
              Linking.openURL(`https://www.youtube.com/watch?v=${item.videoId}`)
            }
          >
            {/* Thumbnail */}
            <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />

            <View style={styles.info}>
              <View style={styles.card1}>
                {/* Title */}
                <Text style={styles.title} numberOfLines={1}>
                  {item.videoTitle}
                </Text>

                {/* Description */}
                <Text style={styles.description} numberOfLines={2}>
                  {item.description}
                </Text>
              </View>
              <Pressable
  onPress={() => context?.toggleBookmark(item)}
  style={({ pressed }) => [
    styles.card2,
    isSaved && styles.saved,   // ⭐ blue background
    pressed && styles.pressed
  ]}
>
  <Ionicons
    name={isSaved ? "checkmark" : "bookmark-outline"}
    size={28}
    color="#fff"
  />
</Pressable>
            </View>
          </Pressable>
        );
      }}
    />
  );
};

export default VideoComponent;

const styles = StyleSheet.create({
  saved: {
  backgroundColor: "#2F80ED", // clean blue
},
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 18,
    padding: 10,
  },

  thumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
  },

  info: {
    display: 'flex',
    flexDirection: 'row',
    gap: 10,
  },

  card1: {
    width: '85%',
  },

  card2: {
    padding: 10,
    backgroundColor: '#198f21',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 10,
    color: 'white',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    color: '#111827',
  },

  description: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  pressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
});
