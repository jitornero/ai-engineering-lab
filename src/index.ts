import { GoogleGenAI } from "@google/genai";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { constants } from "node:module";
import { askGemini } from "./services/gemini.js";


const message: string = "AI Engineering Lab is running";
console.log(message);



const ai = new GoogleGenAI({});
const rl = readline.createInterface({ input, output });


async function runConversation() {
    let previousId: string | undefined = undefined;
    while (true) {

        const prompt = await rl.question("Enter your prompt (or type 'exit' to quit): ")    
        if (prompt.trim() === "exit") {
            console.log("Exiting the program...");
            break;

        }

        else {

            const interaction: { id: string; output_text?: string | undefined } = await ai.interactions.create({
                model: "gemini-3.1-flash-lite",
                input: prompt,
                stream: false,
                previous_interaction_id: previousId,
            });
            
            console.log(interaction.output_text);
            console.log(interaction.id)
            previousId = interaction.id;

        }
    }

}

await runConversation();
rl.close();

