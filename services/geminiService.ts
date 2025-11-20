import { GoogleGenerativeAI } from "@google/generative-ai";
import { PRODUCTS, Product } from "../types";

const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const getStyleAdvice = async (userQuery: string): Promise<string> => {
  // If no API key, return a friendly fallback message
  if (!apiKey || !ai) {
    const products = PRODUCTS;
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    return `For "${userQuery}", we'd recommend trying our ${randomProduct.name}. It's perfect for those laid-back vibes you're seeking.`;
  }

  try {
    const productList = PRODUCTS.map(p => `${p.name} (${p.fit} pant, color: ${p.color}, $${p.price})`).join(', ');
    
    // Try different model names in order of preference
    const modelNames = ['gemini-1.5-flash', 'gemini-pro', 'gemini-1.5-pro'];
    let lastError: Error | null = null;
    
    for (const modelName of modelNames) {
      try {
        const model = ai.getGenerativeModel({ model: modelName });
        
        const prompt = `
          You are a chilled, retro style assistant at a high-end linen beach pants shop called "Linen & Salt".
          The customer asks: "${userQuery}"
          
          Our products: ${productList}
          
          Recommend ONE specific product from our list that fits their vibe. 
          Keep the tone relaxed, vintage, hip, and brief (under 50 words).
          Do not use markdown formatting like bolding. Just plain text.
        `;
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return text || "The spirits of the island are quiet today. Try these pants on for size.";
      } catch (modelError) {
        lastError = modelError as Error;
        console.warn(`Model ${modelName} failed, trying next...`, modelError);
        continue;
      }
    }
    
    // If all models failed, throw the last error
    throw lastError || new Error('All models failed');
  } catch (error: any) {
    console.error("Gemini Error:", error);
    // Return a helpful fallback that matches the user's query
    const products = PRODUCTS;
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    return `Just trust your vibes, man. For "${userQuery}", check out our ${randomProduct.name} - all our linen feels great.`;
  }
};
