const message: string = "AI Engineering Lab is running";
console.log(message);


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",
  input: "Explain how AI works in a few words",
});
console.log(interaction);