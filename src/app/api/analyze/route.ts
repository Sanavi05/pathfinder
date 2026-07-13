import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { TRAJECTORY_SYSTEM_PROMPT } from '@/lib/prompts';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { gpa, budget, targetField, sop } = body;

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not set in the environment variables." },
        { status: 500 }
      );
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const userPrompt = `
Please analyze the following Indian engineering student profile based on your system instructions.

Student Profile:
- CGPA: ${gpa} / 10
- Available Budget: ₹${budget}
- Target Field: ${targetField}

Statement of Purpose / Resume Dump:
${sop}
    `;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: TRAJECTORY_SYSTEM_PROMPT
        },
        {
          role: "user",
          content: userPrompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      response_format: { type: "json_object" }
    });

    const data = chatCompletion.choices[0]?.message?.content;
    if (!data) throw new Error("No text returned from Groq");

    const parsedData = JSON.parse(data);

    return NextResponse.json(parsedData);
  } catch (error: unknown) {
    console.error("Error analyzing profile:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: errorMessage || "Failed to analyze profile. Please ensure your API key is valid." },
      { status: 500 }
    );
  }
}
