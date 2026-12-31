import { askGemini } from "./gemini.js";    
    
let previousId: string | undefined = undefined;

export async function interactionLoop(prompt: string) {

    const interaction = await askGemini(prompt, previousId);
    previousId = interaction.id;

    return interaction;
}