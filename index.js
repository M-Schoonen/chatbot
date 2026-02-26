const axios = require("axios");
const readlineSync = require("readline-sync");

// LMStudio Local Server endpoint
const API_URL = "http://127.0.0.1:1234/v1/completions";
const MODEL_ID = "google/gemma-3-4b";

// Functie die de gebruikerinput naar LMStudio stuurt en antwoord terugkrijgt
async function chatWithBot(userInput) {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: MODEL_ID,
        prompt: `Beantwoord altijd in het Nederlands.\n\nVraag: ${userInput}\nAntwoord:`,
        max_new_tokens: 150,
        temperature: 0.7,
        session: null  // zorgt dat elke vraag los van de vorige wordt behandeld
      },
      { headers: { "Content-Type": "application/json" } }
    );

    // Stuur het antwoord terug naar de chat
    return response.data.choices[0].text.trim();
  } catch (error) {
    console.error("Fout bij API-aanroep:", error.message);
    return "Er ging iets mis.";
  }
}

// Hoofdfunctie om de chat te starten
async function startChat() {
  console.log("Bot: Hallo! Ik ben de mini-chatbot. Stel mij een vraag of typ 'stop' om te stoppen.\n");

  while (true) {
    const userInput = readlineSync.question("Jij: ");

    // Stop de chat
    if (userInput.toLowerCase() === "stop") {
      console.log("Chat beëindigd.");
      break;
    }

    // Reageer op hallo met een vaste reactie zonder LMStudio aan te roepen
    if (userInput.toLowerCase().trim() === "hallo") {
      console.log("Bot: Hallo! Hoe kan ik je helpen?\n");
      continue;
    }

    // Reageer op hoe gaat het
    if (userInput.toLowerCase().includes("hoe gaat het")) {
      console.log("Bot: Met mij gaat het goed, bedankt dat je het vraagt! En met jou?\n");
      continue;
    }

    // Reageer op wie ben jij
    if (userInput.toLowerCase().includes("wie ben jij")) {
      console.log("Bot: Ik ben een mini-chatbot die is gebouwd met Node.js en LMStudio.\n");
      continue;
    }

    // Standaard chatbot reactie via LMStudio
    const botReply = await chatWithBot(userInput);
    console.log("Bot:", botReply, "\n");
  }
}

// Start de chat
startChat();