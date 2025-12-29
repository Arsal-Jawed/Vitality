import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, HealthPlan } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client (ensure API key is available in environment)
const ai = new GoogleGenAI({ apiKey });

export const generateHealthPlan = async (profile: UserProfile): Promise<HealthPlan> => {
  if (!apiKey) {
    throw new Error("API Key not found. Please check your environment configuration.");
  }

  const prompt = `
    Create a personalized health routine for a user with the following profile:
    Name: ${profile.name}
    Age: ${profile.age}
    Gender: ${profile.gender}
    Weight: ${profile.weight}kg
    Goal: ${profile.goal}
    Dietary Preferences: ${profile.dietaryPreferences || "None"}

    The plan should include a specific workout routine and a one-day example diet plan.
    Be motivating, scientific, and practical.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a world-class certified personal trainer and nutritionist.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy title for the plan" },
            summary: { type: Type.STRING, description: "A motivating summary of the strategy" },
            dailyCaloriesTarget: { type: Type.NUMBER, description: "Target daily calorie intake" },
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  sets: { type: Type.STRING },
                  reps: { type: Type.STRING },
                  duration: { type: Type.STRING, description: "Duration if applicable (e.g. 30 mins)" },
                  description: { type: Type.STRING, description: "Short form technique guide" },
                  difficulty: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] }
                },
                required: ["name", "sets", "reps", "description", "difficulty"]
              }
            },
            dietPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ["Breakfast", "Lunch", "Dinner", "Snack"] },
                  name: { type: Type.STRING },
                  calories: { type: Type.NUMBER },
                  protein: { type: Type.STRING },
                  carbs: { type: Type.STRING },
                  fats: { type: Type.STRING },
                  ingredients: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["type", "name", "calories", "ingredients"]
              }
            },
            wellnessTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "summary", "dailyCaloriesTarget", "exercises", "dietPlan", "wellnessTips"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as HealthPlan;
  } catch (error) {
    console.error("Error generating health plan:", error);
    throw error;
  }
};
