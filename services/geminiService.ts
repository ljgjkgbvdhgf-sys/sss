
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const transcribeAudio = async (base64Audio: string, mimeType: string): Promise<string> => {
  if (!base64Audio) {
    throw new Error("Audio data is missing.");
  }
  
  const audioPart = {
    inlineData: {
      mimeType: mimeType,
      data: base64Audio,
    },
  };

  const textPart = {
    text: "You are an expert audio transcription service. Transcribe the following audio which is in Hindi. Your output must be a transliteration of the Hindi words into the English alphabet (also known as Romanized Hindi or Hinglish). Do not translate the meaning. For example, if the audio says 'नमस्ते, आप कैसे हैं?', your output should be 'Namaste, aap kaise hain?'.",
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [textPart, audioPart] },
    });
    
    if (response.text) {
        return response.text.trim();
    } else {
        // This case might happen if the model returns a response with no text, e.g., due to safety settings.
        const candidate = response?.candidates?.[0];
        if (candidate?.finishReason && candidate.finishReason !== 'STOP') {
            throw new Error(`Transcription failed. Reason: ${candidate.finishReason}. Check safety ratings if available.`);
        }
        throw new Error("Transcription failed: The model returned an empty response.");
    }

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to communicate with the transcription service.");
  }
};
