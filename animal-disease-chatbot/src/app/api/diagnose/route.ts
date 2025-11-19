import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const message = formData.get('message') as string;
    const image = formData.get('image') as File;

    let messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: 'You are a veterinary AI assistant specializing in animal diseases. Analyze the provided information and give a diagnosis with possible treatments. Always advise consulting a real veterinarian.',
      },
    ];

    if (image) {
      // Convert image to base64
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64Image = buffer.toString('base64');
      const mimeType = image.type;

      messages.push({
        role: 'user',
        content: [
          { type: 'text', text: message || 'Please analyze this image for animal health issues.' },
          {
            type: 'image_url',
            image_url: {
              url: `data:${mimeType};base64,${base64Image}`,
            },
          },
        ],
      });
    } else {
      messages.push({
        role: 'user',
        content: message,
      });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-vision-preview',
      messages,
      max_tokens: 1000,
    });

    const diagnosis = completion.choices[0]?.message?.content || 'Unable to analyze. Please try again.';

    return NextResponse.json({ diagnosis });
  } catch (error) {
    console.error('Error in diagnose API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}