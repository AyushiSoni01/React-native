import axios from "axios";
import { GEMINI_API_KEY } from "@env";

export const generateText = async () => {
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        contents: [
          {
            parts: [
              { text: "Explain how AI works in a few words" }
            ]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": GEMINI_API_KEY
        }
      }
    );

    console.log(response.data);
  } catch (error: any) {
    console.log("ERROR:", error.response?.data || error.message);
  }
};
