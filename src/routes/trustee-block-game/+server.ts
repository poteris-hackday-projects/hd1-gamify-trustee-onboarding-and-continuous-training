// Trustee Block Game: Scratch-style blocks for building the Board's response to a scenario,
// scored by an LLM (see ./score). One self-contained HTML file, imported as text (?raw);
// the scenarios from scenarios.ts are put into it here, without the model answers.
import html from '#lib/trustee-block-game.html?raw';
import { SCENARIOS } from '#lib/trustee-block-game/scenarios.js';

const forPage = SCENARIOS.map(({ answer: _answer, ...rest }) => rest);
const page = html.replace(
	'"__SCENARIOS__"',
	JSON.stringify(forPage).replace(/</g, '\\u003c')
);

export function GET() {
	return new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
