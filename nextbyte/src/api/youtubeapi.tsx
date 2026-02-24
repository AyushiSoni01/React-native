import axios from 'axios';
import { API_URL, YOUTUBE_API_KEY } from '@env';

// Youtube instance
export const youtubeApi = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Curated Popular Indian Cooking Channels
const POPULAR_CHANNELS = [
  'UCPPIsrNlEkaFQBk-4uNkOaw', // Hebbars Kitchen
  'UCChqsCRFePrP2X897iQkyAA', // Kabita's Kitchen
  'UCyEd6QBSgat5kkC6svyjudA', // Sanjeev Kapoor
  'UCfwCkF3mTohKkiJq9MRnLHg', // CookingShooking
  'UCIEv3lZ_tNXHzL3ox-_uUGQ', // Your Food Lab
];

export type RecipeVideo = {
  recipe: string;
  videoTitle: string;
  description: string;
  videoId: string;
  thumbnail: string;
};

const rankVideos = (items: any[]) => {
  return items.sort((a, b) => {
    const score = (vid: any) => {
      const title = vid.snippet.title.toLowerCase();
      let s = 0;

      if (title.includes('short')) s -= 100;
      if (title.includes('#shorts')) s -= 100;
      if (title.includes('easy')) s += 5;
      if (title.includes('full')) s += 10;
      if (title.includes('recipe')) s += 10;

      if (vid.snippet.thumbnails.high) s += 5;

      return s;
    };

    return score(b) - score(a);
  });
};

export const fetchRecipeVideo = async (
  recipe: string,
): Promise<RecipeVideo | null> => {
  try {
    let collected: any[] = [];

    // Search inside curated channels
    for (const channelId of POPULAR_CHANNELS) {
      const response = await youtubeApi.get('', {
        params: {
          part: 'snippet',
          q: recipe,
          type: 'video',
          maxResults: 2,
          channelId,
          videoCategoryId: '26',
          videoDuration: 'medium',
          regionCode: 'IN',
          videoEmbeddable: 'true',
          safeSearch: 'moderate',
          key: YOUTUBE_API_KEY,
        },
      });

      if (response.data.items?.length) {
        collected.push(...response.data.items);
      }
    }

    // 2️⃣ Fallback to global search if nothing found
    if (collected.length === 0) {
      const fallback = await youtubeApi.get('', {
        params: {
          part: 'snippet',
          q: `${recipe} recipe`,
          type: 'video',
          maxResults: 1,
          videoCategoryId: '26',
          order: 'viewCount',
          videoDuration: 'medium',
          regionCode: 'IN',
          videoEmbeddable: 'true',
          safeSearch: 'moderate',
          key: YOUTUBE_API_KEY,
        },
      });

      collected = fallback.data.items || [];
    }

    if (!collected.length) return null;

    const ranked = rankVideos(collected);
    const best = ranked[0];

    return {
      recipe,
      videoTitle: best.snippet.title,
      description: best.snippet.description,
      videoId: best.id.videoId,
      thumbnail: best.snippet.thumbnails.high.url,
    };
  } catch (error) {
    console.log('Youtube api error:', error);
    return null;
  }
};

// Fetch multiple videos
export const fetchRecipeVideos = async (recipes: string[]) => {
  const response = await Promise.all(
    recipes.map(recipe => fetchRecipeVideo(recipe)),
  );

  return response.filter((video): video is RecipeVideo => video !== null);
};