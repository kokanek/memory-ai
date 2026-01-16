import { streamText, convertToModelMessages, tool, stepCountIs } from 'ai';
import { openai } from "@ai-sdk/openai";
import { z } from 'zod';
import { supermemoryTools } from '@supermemory/tools/ai-sdk'

const customerId = "kapeel-kk";

export async function POST(req) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o"),
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    tools: supermemoryTools(process.env.SUPERMEMORY_API_KEY, {
      containerTags: [customerId]
    }),
  });

  return result.toUIMessageStreamResponse();
}