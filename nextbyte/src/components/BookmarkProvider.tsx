import { StyleSheet, Text, View } from 'react-native'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { RecipeVideo } from '../api/youtubeapi'
import AsyncStorage from '@react-native-async-storage/async-storage'

type ContextType = {
    bookmarks : RecipeVideo[],
    toggleBookmark : (video : RecipeVideo) => void
}

export const BookmarkContext = createContext<ContextType | undefined>(undefined)

const BookmarkProvider = ({children} : {children : React.ReactNode}) => {

    const [bookmarks, setBookmarks] = useState<RecipeVideo[]>([])

    useEffect(()=> {
       const loadBookmarks = async() => {
        try {
            const loadData = await AsyncStorage.getItem('bookmarks')

            if(loadData){
                setBookmarks(JSON.parse(loadData))
            }
        } catch (error) {
            console.log('Error while loading Bookmarks : ', error);
        }
       }

       loadBookmarks()
    }, [])

    const toggleBookmark = async(video : RecipeVideo) => {
        setBookmarks( (prev) => {
            const exists = prev.some(v => v.videoId === video.videoId)

            let updated

            if(exists){
                updated = prev.filter(v => v.videoId !== video.videoId)
            }else{
                updated = [...prev, video]
            }

            AsyncStorage.setItem('bookmarks', JSON.stringify(updated))
            return updated
        })
    };

  return (
    <BookmarkContext.Provider value= {{bookmarks, toggleBookmark}}>
        {children}
    </BookmarkContext.Provider>
  )
}

export default BookmarkProvider

const styles = StyleSheet.create({})