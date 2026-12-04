// Scores a procedure built in the Trustee Block Game. POST { scenario, procedure } and get
// back { resolution, compliance, duties, strengths, gaps, verdict }. The model reads the
// scenario, its model answer and a rubric from the Charity Commission's CC3a, CC3 and CC29.
import { json } from '@sveltejs/kit';
import { SCORER_MODEL } from '$app/env/private';
import { complete } from '#lib/server/llm.js';
import { RUBRIC, SCENARIOS } from '#lib/trustee-block-game/scenarios.js';

const fail = (status: number, message: string) => json({ message }, { status });

const SYSTEM = `You score answers in a training game for charity trustees in England and Wales.
Score strictly and fairly, and reply with JSON only.`;

export async function POST({ request }) {
	const body = (await request.json().catch(() => null)) as {
		scenario?: unknown;
		procedure?: unknown;
	} | null;
	const s = SCENARIOS.find((x) => x.id === body?.scenario);
	const procedure = typeof body?.procedure === 'string' ? body.procedure.trim() : '';
	if (!s) return fail(400, 'Unknown scenario');
	if (!procedure) return fail(400, 'The procedure is empty');
	if (procedure.length > 6000) return fail(400, 'The procedure is too long');

	const prompt = `SCENARIO: ${s.title}
${s.situation}

ALREADY SET (fixed rules the procedure must respect):
${s.alreadySet.map((x) => '- ' + x).join('\n')}

QUESTIONS THE PROCEDURE SHOULD ANSWER: ${s.questions.join(' ')}

MODEL ANSWER (what the law and Charity Commission guidance require):
${s.answer.map((x) => '- ' + x).join('\n')}

OURS TO DECIDE (the law leaves these to the Board; sensible choices here earn credit):
${s.ours.map((x) => '- ' + x).join('\n')}

RUBRIC:
${RUBRIC}

PLAYER'S PROCEDURE (numbered blocks, "[Category] text"; ____ or [not chosen] means left empty):
${procedure}

How to score:
- resolution (0-100): how fully it handles the situation and answers each question. Empty parts count as missing.
- compliance (0-100): how well it matches the model answer, the rubric and the already-set rules. If any step contradicts the law or a fixed rule, compliance is at most 40.
- duties: one entry for each of the six duties, 0-100, or null if this scenario doesn't really engage that duty.
Reply with JSON only, no prose, in exactly this shape:
{"resolution":0,"compliance":0,"duties":[{"n":1,"score":0,"note":"max 15 words"}],"strengths":["max 3, short"],"gaps":["max 4, each a concrete fix naming the block or the missing step"],"verdict":"one sentence"}`;

	let text = '';
	try {
		text = await complete(
			[
				{ role: 'system', content: SYSTEM },
				{ role: 'user', content: prompt }
			],
			{ model: SCORER_MODEL, temperature: 0.2 }
		);
	} catch (e) {
		console.error(e);
		return fail(502, (e as Error).message);
	}
	const match = text.match(/\{[\s\S]*\}/);
	try {
		return json(JSON.parse(match ? match[0] : text));
	} catch {
		console.error('Scorer reply was not JSON:', text.slice(0, 500));
		return fail(502, 'The scorer did not reply in the expected format');
	}
}
