import axios from 'axios';
import {OPENAI_API_KEY} from '@env';

export const fetchRecipe = async (ingredients: any[]) => {
  try {
    const response = axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `
You are a recipe generator.

Return ONLY valid JSON array.

Format:
[
 { "name": "", "description": "" }
]
`,
          },
          {
            role: 'user',
            content: `Ingredients: ${JSON.stringify(ingredients)}`,
          },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const text = response.data.choices[0].message.content;

    try {
      return JSON.parse(text);
    } catch {
      console.log('Invalid JSON: ', text);
      return [];
    }
  } catch (error) {
    console.log('API Error:', error);
    return [];
  }
};
