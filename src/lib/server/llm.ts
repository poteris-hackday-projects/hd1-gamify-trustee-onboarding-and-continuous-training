/**
 * One call to an LLM through OpenRouter's OpenAI-compatible API. Server-only: the key
 * never reaches the browser. Swap in the `openai` npm package if you prefer:
 * new OpenAI({ baseURL: 'https://openrouter.ai/api/v1', apiKey }).
 */
import { OPENROUTER_API_KEY, OPENROUTER_MODEL } from '$app/env/private';

export interface Message {
	role: 'system' | 'user' | 'assistant';
	content: string;
}

export interface Options {
	/** An OpenRouter model id, to use instead of OPENROUTER_MODEL. */
	model?: string;
	temperature?: number;
}

export async function complete(messages: Message[], options: Options = {}): Promise<string> {
	if (!OPENROUTER_API_KEY)
		throw new Error('OPENROUTER_API_KEY is not set: see README, "Settings and secrets"');
	const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
		method: 'POST',
		headers: {
			authorization: `Bearer ${OPENROUTER_API_KEY}`,
			'content-type': 'application/json',
			'x-title': 'Charity Tools Hack Day'
		},
		body: JSON.stringify({
			model: options.model || OPENROUTER_MODEL,
			messages,
			...(options.temperature === undefined ? {} : { temperature: options.temperature })
		})
	});
	if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 300)}`);
	const data = (await res.json()) as { choices: { message: { content: string } }[] };
	return data.choices[0]?.message.content ?? '';
}
