import { GoogleGenAI } from "@google/genai";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { constants } from "node:module";

const message: string = "AI Engineering Lab is running";
console.log(message);



const ai = new GoogleGenAI({});
const rl = readline.createInterface({ input, output });


async function runConversation() {

    while (true) {

        const prompt = await rl.question("Enter your prompt (or type 'exit' to quit): ")    
        if (prompt.trim() === "exit") {
            console.log("Exiting the program...");
            break;

        }

        else {

                const interaction = await ai.interactions.create({
                model: "gemini-3.1-flash-lite",
                input: prompt,
            });

            console.log(interaction.output_text);
        }
    }

}

await runConversation();
rl.close();

