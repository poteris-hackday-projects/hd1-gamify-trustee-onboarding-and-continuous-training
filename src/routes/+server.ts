// The home page: the Trustee Onboarding App. It's one self-contained HTML file, imported
// as text (?raw) so its inline styles and scripts are served exactly as written.
import html from '#lib/trustee-onboarding-app.html?raw';

export function GET() {
	return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
