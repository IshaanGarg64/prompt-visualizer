import { NextRequest, NextResponse } from 'next/server';
import { parsePrompt as simpleParse } from '../../utils/parser';
import { ParsedPrompt } from '../../types/schema';

// handler for POST /api/parse
export async function POST(request: NextRequest) {
  const { prompt } = await request.json();
  let parsed: ParsedPrompt | null = null;

  const hfKey = process.env.HF_API_KEY;
  if (hfKey) {
    try {
      const { HfInference } = await import('@huggingface/inference');
      const client = new HfInference(hfKey);
      const model = 'gpt2-large'; // lightweight model, free-tier; replace if desired

      const instruction = `You are a parser that reads networking/cybersec prompts and outputs JSON with schema {"concept":string, "topology":{nodes:[{id,label,type,position?}], links:[{id,source,target}]}, "params":{}, "viz_type":string, "interactivity":string[]}. Only output valid JSON.`;
      const input = `${instruction}\nPrompt: "${prompt}"`;

      const response = await client.textGeneration({
        model,
        inputs: input,
        parameters: { max_new_tokens: 300, temperature: 0.2 },
      });

      // the model returns text; attempt to parse JSON inside
      let text = response.generated_text || '';
      // extract first {...} block
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          parsed = JSON.parse(match[0]);
        } catch (e) {
          console.error('HF parse error', e, text);
        }
      }
    } catch (err) {
      console.error('HF inference failed', err);
    }
  }

  if (!parsed) {
    // fallback to simple parser
    parsed = simpleParse(prompt);
  }

  return NextResponse.json(parsed);
}
