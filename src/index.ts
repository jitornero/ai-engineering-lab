import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { constants } from "node:module";
import { askGemini } from "./services/gemini.js";
import { interactionLoop } from "./services/conversation.js";

const message: string = "AI Engineering Lab is running";
console.log(message);



const rl = readline.createInterface({ input, output });


async function runConversation() {
    while (true) {

        const prompt = await rl.question("Enter your prompt (or type 'exit' to quit): ")    
        if (prompt.trim() === "exit") {
            console.log("Exiting the program...");
            break;

        }

        else {
            const interaction = await interactionLoop(prompt);
            console.log(interaction.output_text);
            console.log(interaction.id)
            
        }
    }

}

await runConversation();
rl.close();

