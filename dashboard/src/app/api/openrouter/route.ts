import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'OPENROUTER_API_KEY is not configured' }, { status: 500 });
    }

    const { model, messages } = await request.json();

    const upstreamResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
      }),
    });

    const data = await upstreamResponse.json();

    return NextResponse.json(data, { status: upstreamResponse.status });
  } catch (error: any) {
    console.error('OpenRouter proxy error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}