
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Analyze agricultural crop quality using the high-performance Gemini 3 Flash model
export const analyzeCropQuality = async (imageBase64: string): Promise<{ cropType: string; grade: string; confidence: number; findings: string; estimatedMoisture: number }> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Analyze this agricultural crop image for the Nigerian 2026 market. 
  1. Identify crop type.
  2. Assess quality: color vibrancy, texture, size uniformity, and presence of foreign matter.
  3. Estimate moisture content based on surface sheen and grain plumpness (Nigerian standard: <13% is ideal for dry grains).
  4. Assign a grade (A-D).
  Return response in JSON format.`;

  // FIX: Added 'cropType' to the responseSchema to ensure the AI correctly outputs the identification requested in the prompt
  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
          { text: prompt }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          cropType: { type: Type.STRING },
          grade: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          findings: { type: Type.STRING },
          estimatedMoisture: { type: Type.NUMBER, description: "Percentage estimate of moisture" }
        },
        required: ["cropType", "grade", "confidence", "findings", "estimatedMoisture"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

// Fetch localized Nigerian market insights using the Gemini 3 Flash model
export const getMarketInsights = async (cropType: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `As an agricultural economist in Nigeria, provide a brief 2026 trend report for ${cropType}. Include:
    - Current farmgate price vs warehouse price.
    - Moisture content premium trends.
    - Demand from top 5 FMCGs (Nestle, Olam, etc.).
    - Supply chain risks (logistics/fuel).`
  });
  return response.text || "Market data unavailable.";
};
