// The pack used to live here: send old links to the home page.
import { redirect } from '@sveltejs/kit';

export function GET() {
	redirect(301, '/');
}
