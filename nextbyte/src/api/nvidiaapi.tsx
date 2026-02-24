import { NVIDIA_API_KEY } from '@env';
import axios from 'axios';

export const recipeDdata = async (recipeList: any[]) => {
  const list = [
    { vegetable: 'tomato', quantity: 2 },
    { vegetable: 'potato', quantity: 2 },
  ];

  try {
    const res = await axios.post(
      'https://integrate.api.nvidia.com/v1/chat/completions',
      {
        model: 'meta/llama3-8b-instruct',
        messages: [
          {
            role: 'user',
            content: `
You are a strict Indian recipe generator.

TASK:
Generate highly specific Indian recipe names based ONLY on the ingredients provided.
Do NOT invent main ingredients not listed.
You may assume basic pantry items (salt, water, oil, spices).

INGREDIENTS:
${JSON.stringify(recipeList)}

RULES:
- Output ONLY valid JSON
- Output ONLY an array of strings
- No explanation or extra text
- Output actual and sensible recipe names

- Make names realistic

- Generate 5 recipes
- If unsure, return []

Return only valid JSON.

FORMAT:
[
"Recipe Name",
]
`,
          },
        ],
        max_tokens: 100,
      },
      {
        headers: {
          Authorization: `Bearer ${NVIDIA_API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
    );

    return res.data.choices[0].message.content;
  } catch (e: any) {
    console.log('STATUS:', e.response?.status);
    console.log('DATA:', e.response?.data);
  }
};
