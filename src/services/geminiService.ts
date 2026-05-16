import { GoogleGenAI, Type } from "@google/genai";

const MODELS = [
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite",
  "gemini-3.1-pro-preview"
];

export async function callGemini(prompt: string, systemInstruction?: string, useSearch = false) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  for (const modelName of MODELS) {
    try {
      const config: any = {
        systemInstruction,
      };

      if (useSearch) {
        config.tools = [{ googleSearch: {} }];
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config,
      });

      return {
        text: response.text || "",
        sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
      };
    } catch (error: any) {
      console.warn(`Model ${modelName} failed, trying next...`, error);
      if (error.status === 429) continue; // Rate limit
      if (MODELS.indexOf(modelName) === MODELS.length - 1) throw error;
    }
  }
  throw new Error("All models failed");
}

export async function fetchUpcomingMatches() {
  const prompt = "Find the next 5 major upcoming cricket matches (IPL 2024/2025, ICC tournaments, or major internationals). Return JSON format: { matches: [{ teams: 'Team1 vs Team2', venue, time, tournament }] }";
  const systemInstruction = "You are a real-time cricket scheduler. Use Google Search. Return ONLY valid JSON.";
  
  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { matches: [] };
  }
}

export async function fetchRecentResults() {
  const prompt = "Find the results of the 5 most recent major cricket matches (IPL or International). Return JSON: { results: [{ teams, score, resultText, date }] }";
  const systemInstruction = "You are a cricket results reporter. Use Google Search. Return ONLY valid JSON.";

  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { results: [] };
  }
}

export async function searchMatchDetails(query: string) {
  const prompt = `Find detailed information about the cricket match or tournament related to: "${query}". Provide a summary of the result, top performers, and key stats. Return JSON: { result: { title, summary, keyStats: [], players: [] } }`;
  const systemInstruction = "You are a cricket encyclopedia. Use Google Search to find specific match details. Return ONLY valid JSON.";

  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { result: null };
  }
}

export async function fetchSeasonMatchList(season: string) {
  const prompt = `Find a list of all matches from the ${season} season. Group them by match number (Match 1, Match 2, etc.). For each match, provide the teams and the winner. Return JSON: { matches: [{ matchNo, teams, winner, date }] }`;
  const systemInstruction = "You are a cricket data archivist. Use Google Search for accuracy. Return ONLY valid JSON.";

  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { matches: [] };
  }
}

export async function fetchHistoricalRecords(category: string) {
  const prompt = `Use Google Search to find detailed historical records for ${category} (IPL, T20 World Cup, or ODI World Cup) from 2007 to 2024. Extract the winner, runner-up, and the Player of the Tournament (Impact Player) for each edition. Return JSON: { records: [{ tournament, year, winner, runnerUp, topPerformer }] }`;
  const systemInstruction = "You are a precise cricket historian. Use Google Search for accuracy. Return ONLY valid JSON.";

  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { records: [] };
  }
}
export async function fetchSeasonStats() {
  const prompt = "Provide current IPL 2024 or 2025 season stats: Top 5 run scorers (Orange Cap contenders) and Top 5 wicket takers (Purple Cap contenders). Also include the latest points table top 4. Return JSON: { orangeCap: [{ name, runs, sr }], purpleCap: [{ name, wickets, econ }], pointsTable: [{ team, played, won, points }] }";
  const systemInstruction = "You are a cricket statistician. Use Google Search. Return ONLY valid JSON.";
  
  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    return { orangeCap: [], purpleCap: [], pointsTable: [] };
  }
}

export async function fetchRealScoreboard() {
  const prompt = "Find the most recent IPL match details from yesterday (look for LSG vs GT or similar) or the current live match. Provide details in JSON format: { team1: { name, shortName, score, wickets, overs, isBatting }, team2: { name, shortName, score, wickets, overs, isBatting }, onStrike: 'Batsman name (runs)', nonStriker: 'Batsman name (runs)', bowler: 'Name', bowlerStats: 'O-M-R-W', venue, status, toss, target, funnyCommentary: 'Generate a funny, witty, roasty 1-line commentary about the match state' }. Be extremely precise with scores.";
  
  const systemInstruction = "You are a real-time cricket data parser. Use Google Search. Return ONLY valid JSON.";
  
  try {
    const result = await callGemini(prompt, systemInstruction, true);
    const cleanJson = result.text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Failed to fetch scoreboard:", error);
    return {
      team1: { name: "Lucknow Super Giants", shortName: "LSG", score: "163", wickets: 5, overs: "20.0", isBatting: false, logoColor: "#004BA0" },
      team2: { name: "Gujarat Titans", shortName: "GT", score: "130", wickets: 10, overs: "18.5", isBatting: true, logoColor: "#FFB800" },
      onStrike: "Finished",
      nonStriker: "Game Over",
      bowler: "Yash Thakur",
      bowlerStats: "3.5-0-30-5",
      venue: "Ekana Stadium, Lucknow",
      status: "LSG won by 33 runs",
      toss: "LSG won the toss and chose to bat",
      target: 164,
      funnyCommentary: "LSG defended a score that even a gully cricket team would be nervous about. GT's batting was more lost than a tourist in Chandni Chowk."
    };
  }
}

export async function getBallCommentary(matchState: string, funny = false) {
  const prompt = `Generate a one-line, exciting cricket commentary for the next ball based on this match state: ${matchState}. ${funny ? "Make it absolutely hilarious, witty, and slightly roasty toward the players or the situation." : "Be concise, punchy, and professional."}`;
  const systemInstruction = funny 
    ? "You are a hilarious cricket commentator who loves memes and witty insults. Think Navjot Singh Sidhu on caffeine mixed with a stand-up comedian." 
    : "You are a world-class cricket commentator like Harsha Bhogle.";
  
  const result = await callGemini(prompt, systemInstruction);
  return result.text;
}

export async function getPrediction(matchState: string) {
  const prompt = `Predict the outcome of the next ball (Dot, Single, Boundary, Wicket) and give a percentage probability based on this state: ${matchState}. Format: { "prediction": "text", "confidence": number, "reasoning": "text" }`;
  const systemInstruction = "You are a data-driven cricket analyst. Return JSON ONLY.";
  const result = await callGemini(prompt, systemInstruction);
  try {
    return JSON.parse(result.text.replace(/```json|```/g, "").trim());
  } catch {
    return { prediction: "Dot Ball", confidence: 65, reasoning: "Tight bowling in the death overs." };
  }
}
