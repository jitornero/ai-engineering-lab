
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { askGemini } from "./gemini.js";
import { interactionLoop } from "./conversation.js";

const rl = readline.createInterface({ input, output });
const exit = 'exit';
export async function runCLI() {


    while (true) {
    const prompt = await rl.question("Enter your prompt (or type 'exit' to quit): ")    

            if (prompt.trim() === exit) {
                console.log("Exiting the program...");
                break;

            }

            else {
                const interaction = await interactionLoop(prompt);
                console.log(interaction.output_text);
                console.log(interaction.id)
            }
        }

        rl.close();
}
