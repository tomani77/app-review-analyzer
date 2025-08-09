
import { OLLAMA_API_ENDPOINT } from '../config/config.js';
import fetch from 'node-fetch';
import http from 'http';

const agent = new http.Agent({ keepAlive: true });

export const getSummary = async (prompt) => {
    console.log("invoking ollama api.........")
    const ollamaResponse = await fetch(OLLAMA_API_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'llama3.1:8b-instruct-q2_K',
            prompt: prompt,
            stream: false
        }),
        agent,
        signal: AbortSignal.timeout(3600000)
    });

    if (!ollamaResponse.ok) {
        throw new Error(`Ollama API responded with status ${ollamaResponse.status}`);
    }

    const data = await ollamaResponse.json();

    return data.response.trim();
};
