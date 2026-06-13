import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the official Gemini Client on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { wpm, accuracy, timeSec, errors, language } = body;

    // Build a highly tailored prompt based on the typed performance
    const isIndo = language === "indonesian";
    
    const userPrompt = `
      Analyze this typing test performance and return a coaching assessment in JSON:
      - Words Per Minute (WPM): ${wpm}
      - Accuracy: ${accuracy}%
      - Test Duration: ${timeSec} seconds
      - Mistyped Words List: ${JSON.stringify(errors || [])}
      - Output Language: ${isIndo ? "Indonesian" : "English"}

      Required response metrics:
      - rankTitle: A cool desert-themed animal title (e.g., "Desert Gazelle", "Fennec Fox", "Coyote", "Sidewinder", "Sage Turtle", etc. translated to Indonesian if requested).
      - speedCategory: e.g., Beginner, Intermediate, Proficient, Elite, Master.
      - evaluation: A micro-critique (2-3 sentences) evaluating their accuracy vs speed. Focus on mechanical advice, spacing rhythm, or finger stabilization.
      - tips: An array of exactly 3 highly specific mechanical typing micro-actions based on their mistakes list or metrics. (e.g., "stabilize your left pinky key swaps")
    `;

    const systemInstruction = isIndo
      ? "Anda adalah pelatih mengetik profesional FennecType yang tenang, intelektual, dan menyukai estetika minimalis gurun. Berikan anjuran taktis yang realistis."
      : "You are a professional FennecType typing coach. Calm, intellectual, and desert-minimalist. Provide tactical, realistic keystroke advice.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankTitle: {
              type: Type.STRING,
              description: "Desert-themed typewriter rank (e.g., 'Fennec Fox' or 'Rubah Fennec')."
            },
            speedCategory: {
              type: Type.STRING,
              description: "Simple speed category descriptor."
            },
            evaluation: {
              type: Type.STRING,
              description: "A professional, personalized typing analysis paragraph."
            },
            tips: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "Exactly 3 concise, tactical typing tips."
            }
          },
          required: ["rankTitle", "speedCategory", "evaluation", "tips"]
        }
      }
    });

    const jsonText = response.text || "{}";
    return NextResponse.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Gemini API Error in /api/coach:", error);
    return NextResponse.json(
      {
        rankTitle: "Desert Observer",
        speedCategory: "Normal",
        evaluation: "Analysis completed. Continue practicing on FennecType to steady your hand and flow.",
        tips: [
          "Maintain a steady, continuous rhythm instead of standard bursts.",
          "Keep your fingers closer to the home row to minimize travel time.",
          "Prioritize accuracy over speed; speed emerges naturally from muscle memory."
        ]
      },
      { status: 200 } // fallback gracefully
    );
  }
}
