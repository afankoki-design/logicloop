import { generateObject } from 'ai';
import { aiProvider, SYSTEM_PROMPTS } from '@/utils/ai';
import { NextResponse } from 'next/server';
import { z } from 'zod';

export const maxDuration = 60; // Portfolios take longer

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const resumeText = formData.get('resumeText') as string;

    if (!resumeText) {
      return NextResponse.json({ error: 'Resume text is required' }, { status: 400 });
    }

    const { object } = await generateObject({
      model: aiProvider('gemini-2.5-flash'),
      system: SYSTEM_PROMPTS.PORTFOLIO_GENERATOR,
      prompt: `Please generate a portfolio from the following resume text:\n\n${resumeText}`,
      schema: z.object({
        hero: z.object({
          headline: z.string(),
          subheadline: z.string(),
        }),
        skills: z.array(z.string()),
        projects: z.array(z.object({
          name: z.string(),
          description: z.string(),
        }))
      })
    });

    return NextResponse.json({ success: true, portfolio: object });
  } catch (error) {
    console.error('AI Portfolio Generator error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
