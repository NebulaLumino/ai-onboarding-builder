import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const getClient = () =>
  new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: 'No prompt provided' }, { status: 400 });

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: `You are an expert HR and onboarding specialist. Generate a comprehensive onboarding plan for a new hire including:
1. Day 1 Plan (setup, introductions, orientation)
2. Week 1 Tasks (tool access, first projects, initial training)
3. 30-Day Milestones (goals, check-ins, progress markers)
4. 60-Day Checkpoint (performance touchpoint, feedback)
5. 90-Day Plan (full integration, completion review)
6. Tool Access Checklist (software, accounts, permissions needed)
7. Training Resources (courses, docs, videos by role)
8. Mentor/Buddy Assignment suggestions
9. Key Contacts (roles to meet and why)

Be specific with timelines, owners, and success criteria.`,
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
