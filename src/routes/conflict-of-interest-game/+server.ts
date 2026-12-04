// Conflict of Interest game: sample scenario and answer 1. One self-contained HTML file,
// imported as text (?raw) so its inline styles and scripts are served exactly as written.
import html from '#lib/conflict-of-interest-game.html?raw';

export function GET() {
	return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
