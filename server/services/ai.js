import axios from 'axios';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

export async function getAiChatReply(prompt) {
  if (!process.env.OPENAI_API_KEY) {
    const lower = prompt.toLowerCase();
    if (lower.includes('motivate') || lower.includes('tired')) {
      return "You've got this. Start small, stay consistent, and reward each study session to keep momentum strong.";
    }
    if (lower.includes('explain') || lower.includes('how')) {
      return 'Break the concept into simple parts, review examples, and test yourself with quick recall questions.';
    }
    if (lower.includes('summary') || lower.includes('summarize')) {
      return 'Use a 3-part summary: key idea, one example, and one question you can answer without notes.';
    }
    return 'This is a future-ready AI mentor response. Add your OpenAI API key to the backend to enable real-time guidance.';
  }

  const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
  const response = await axios.post(
    OPENAI_URL,
    {
      model,
      messages: [
        { role: 'system', content: 'You are Planora, a friendly, concise study mentor for students. Give practical plans, motivation, explanations, and revision strategies.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 350,
      temperature: 0.8
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      }
    }
  );

  return response.data.choices?.[0]?.message?.content?.trim() || "I'm ready to help you, but something went wrong with the AI response.";
}
