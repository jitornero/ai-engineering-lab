import { GoogleGenAI } from "@google/genai";




const ai = new GoogleGenAI({});

export async function askGemini(prompt: string, previousId: string | undefined) {


    const interaction: { id: string; output_text?: string | undefined } = await ai.interactions.create({
                    model: "gemini-3.1-flash-lite",
                    input: prompt,
                    stream: false,
                    previous_interaction_id: previousId,
                });
                
                return interaction;


    }

