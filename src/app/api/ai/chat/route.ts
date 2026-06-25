import { streamText } from 'ai';
import { aiProvider, SYSTEM_PROMPTS } from '@/utils/ai';
import { NextResponse } from 'next/server';

export const maxDuration = 30; // Vercel limit

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages) {
      return NextResponse.json({ error: 'Messages are required' }, { status: 400 });
    }

    const result = streamText({
      model: aiProvider('gemini-2.5-flash'),
      system: SYSTEM_PROMPTS.CHAT_ASSISTANT,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('AI Chatbot error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
