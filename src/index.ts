import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { constants } from "node:module";
import { askGemini } from "./services/gemini.js";
import { interactionLoop } from "./services/conversation.js";
import { runCLI } from "./services/cli.js";


const message: string = "AI Engineering Lab is running";
console.log(message);


await runCLI();




