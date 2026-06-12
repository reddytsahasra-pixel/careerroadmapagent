// ── API Layer (Google GenAI SDK - latest) ──
let genAIClient = null;

async function getClient() {
  if (genAIClient) return genAIClient;
  const { GoogleGenAI } = await import('https://esm.sh/@google/genai@1.3.0');
  genAIClient = new GoogleGenAI({ apiKey: CONFIG.API_KEY });
  return genAIClient;
}

const API = {
  async _call(messages) {
    const ai = await getClient();

    // Build contents array
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: CONFIG.MODEL,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 1024,
        temperature: 0.7,
      }
    });

    return response.text;
  },

  async send(userMessage) {
    State.addMessage('user', userMessage);
    const reply = await this._call(State.messages);
    State.addMessage('assistant', reply);
    return reply;
  },

  async init() {
    const reply = await this._call([{ role: 'user', content: 'Hello, I want to plan my career.' }]);
    State.addMessage('assistant', reply);
    return reply;
  }
};
