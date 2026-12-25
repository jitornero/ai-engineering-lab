const message: string = "AI Engineering Lab is running";
console.log(message);

import { GoogleGenAI } from "@google/genai";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';


const ai = new GoogleGenAI({});


const rl = readline.createInterface({ input, output });
const answer = await rl.question('Enter your question:  ');

const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",
  input: answer,
});

console.log(interaction.output_text);
//console.log(`You question was: ${answer}`);

rl.close();
