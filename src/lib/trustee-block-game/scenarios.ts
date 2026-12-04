/**
 * Scenarios for the Trustee Block Game (/trustee-block-game). Edit this file to add or
 * change a scenario: the page and the scoring both read it.
 *
 * Block text syntax:
 * - {right|wrong|wrong} makes a dropdown. Put the right answer FIRST: the page shuffles
 *   the options, and the quick check counts a block as right when every dropdown in it
 *   is set to its first option.
 * - {_hint_} makes a fill-in-the-blank with "hint" as its placeholder.
 * - key: true marks a block the procedure needs (counted in the quick check).
 * - trap: true marks a block that shouldn't be in a good procedure.
 *
 * Content is from sample scenario and answer 1 (src/lib/conflict-of-interest-game.html),
 * based on the Charity Commission's "Managing conflicts of interest in a charity" and CC29.
 */

export type BlockCategory = 'when' | 'do' | 'decide' | 'record';

export interface BlockTemplate {
	cat: BlockCategory;
	text: string;
	key?: boolean;
	trap?: boolean;
}

export interface Scenario {
	id: string;
	tab: string;
	title: string;
	background: string;
	situation: string;
	/** What the law and our documents already fix. */
	alreadySet: string[];
	/** What the procedure should answer. */
	questions: string[];
	blocks: BlockTemplate[];
	/** Model answer, sent to the scorer only (never to the page). */
	answer: string[];
	/** What the law leaves to the Board. */
	ours: string[];
}

const CONTACT: BlockTemplate = {
	cat: 'record',
	text: 'Tell {_who_} by {email|WhatsApp|phone call|letter} within {_how many_} {days|hours|weeks}'
};

export const SCENARIOS: Scenario[] = [
	{
		id: 'loyalty',
		tab: 'Scenario 1',
		title: 'The funder on our Board',
		background:
			"A conflict of interest is any situation where a trustee's personal interests, or their loyalty to someone or something outside the charity, could influence a decision they make for the charity. There are two common types: financial conflicts and loyalty conflicts.",
		situation:
			"We're applying for funding from the FUN Foundation. One of our trustees is a decision-maker there. They only find out when they are reviewing our application. What do they need to do?",
		alreadySet: [
			'Law: declare the conflict, stop it affecting the decision, and record it and how it was handled.',
			"Trustee Manual: declare it as soon as it arises and accept the Board's judgement.",
			'The Articles have no conflicts clause.'
		],
		questions: [
			'Who hears first?',
			'By when?',
			'Who decides?',
			'How is everyone told, and where is it recorded?'
		],
		blocks: [
			{ cat: 'when', text: "When a trustee finds they're reviewing our application at the FUN Foundation" },
			{ cat: 'do', key: true, text: 'Name it: this is a {loyalty|financial|personal} conflict' },
			{
				cat: 'do',
				key: true,
				text: 'At the Foundation, the trustee {stops reviewing our application and steps out of the decision|finishes the review, since they will be fair|passes it to a colleague without saying why}'
			},
			{
				cat: 'do',
				key: true,
				text: 'The trustee tells {the other trustees|only the Chair|nobody} {early, before any discussion or decision|after the grant is decided|only if someone asks}'
			},
			{
				cat: 'do',
				key: true,
				text: 'At our Board meeting, the trustee {leaves the discussion|stays and listens quietly|chairs the discussion} and {does not vote|votes last|votes only if it is close}'
			},
			{ cat: 'decide', key: true, text: 'The conflicted trustee {is not counted|is counted} in the quorum' },
			{
				cat: 'decide',
				key: true,
				text: 'Managing the conflict is the job of {all the trustees|the conflicted trustee alone|the Director}'
			},
			{
				cat: 'decide',
				text: 'The {remaining trustees|Co-Chairs|Director} decide {_what_} by {majority vote|consensus}'
			},
			{
				cat: 'record',
				key: true,
				text: 'Record in {the minutes|a private email|the funder file} what the conflict was, who it affected, when it was declared and how it was managed'
			},
			{ cat: 'do', trap: true, text: 'The trustee keeps reviewing, because they know both sides best' },
			CONTACT
		],
		answer: [
			'This is a loyalty conflict: the trustee owes loyalty to both organisations, even though no money goes to them.',
			'At the Foundation, they should stop reviewing our application and step out of the decision.',
			'They must tell the other trustees on our Board, and do it early, before any discussion or decision.',
			'As a minimum, they should leave the discussion, not vote and not be counted in the quorum.',
			'Managing the conflict is the responsibility of all the trustees.',
			'The Board must record what the conflict was, who it affected, when it was declared and how it was managed.'
		],
		ours: [
			"Whether the trustee receives Board papers about this bid. The guidance doesn't say, so it's our choice.",
			'Who leads our application instead, and how we keep information from the Foundation and from us separate.',
			'Whether we mention the connection in the application itself.',
			"Whether to write a conflicts of interest policy, since our Articles don't have a conflicts clause."
		]
	},
	{
		id: 'financial',
		tab: 'Scenario 2',
		title: 'The half-price printer',
		background:
			'A financial conflict is when a trustee, or a person or organisation connected to them, could get money or something else of value from a trustee decision.',
		situation:
			'One of our trustees runs a printing business. They offer to print our annual report at half the usual price. The Board is about to choose a printer. What should happen?',
		alreadySet: [
			'Law: declare the conflict, stop it affecting the decision, and record it and how it was handled.',
			'Paying a trustee or their business usually needs specific authority, such as a clause in the Articles.',
			"Trustee Manual: declare it as soon as it arises and accept the Board's judgement."
		],
		questions: [
			'Who hears first?',
			'By when?',
			'Who decides?',
			'How is everyone told, and where is it recorded?'
		],
		blocks: [
			{ cat: 'when', text: 'When a trustee offers their own business to do paid work for the Charity' },
			{ cat: 'do', key: true, text: 'Name it: this {is|is not|might be} a {financial|loyalty|minor} conflict' },
			{
				cat: 'do',
				key: true,
				text: 'It is still a conflict even though {the Charity would get a good deal|the trustee is very experienced|the amount is small}'
			},
			{
				cat: 'do',
				key: true,
				text: 'Before the Board discusses printers, the trustee {declares it to the other trustees|waits to see if they are chosen|asks the printer to quote anonymously}'
			},
			{
				cat: 'do',
				key: true,
				text: 'The trustee {leaves the discussion and does not vote|stays to explain the offer and votes|votes but abstains if it is close}'
			},
			{ cat: 'decide', key: true, text: 'The conflicted trustee {is not counted|is counted} in the quorum' },
			{ cat: 'do', text: 'Get {_number_} other quotes to compare' },
			{ cat: 'do', text: 'Check what {our Articles|the Trustee Manual|the printer} allow about paying a trustee' },
			{
				cat: 'decide',
				text: 'The {remaining trustees|Co-Chairs|Director} choose the printer by {majority vote|consensus}'
			},
			{
				cat: 'record',
				key: true,
				text: 'Record the conflict and how it was managed in {the minutes|a private email|the invoice}'
			},
			{ cat: 'do', trap: true, text: 'Accept the offer straight away, because it saves the Charity money' },
			CONTACT
		],
		answer: [
			'This is a financial conflict of interest.',
			'It is still a conflict even though the Charity would get a good deal.',
			'The trustee must declare it to the other trustees before the Board discusses printers.',
			'They should leave the discussion and not vote, and they are not counted in the quorum.',
			'The Board must record the conflict and how it was managed.'
		],
		ours: [
			'Whether to accept the offer, or get other quotes to compare. First check what our Articles allow: paying a trustee\'s business usually needs specific authority.',
			'How we show the decision was made in the Charity\'s best interests, for example by noting the quotes in the minutes.'
		]
	}
];

/** Paraphrased from Charity Commission CC3a, CC3 and CC29. Sent to the scorer. */
export const RUBRIC = `Charity Commission CC3a, the six main duties of trustees:
1 Purposes and public benefit: keep the charity focused on its purposes; be able to show its activities serve them and the public.
2 Governing document and the law: follow the governing document (Articles) and charity law.
3 Best interests: decide for the charity alone; identify, declare and manage conflicts of interest; no unauthorised benefit.
4 Resources: use assets only for the charity's purposes; avoid inappropriate risk; safeguards against misuse.
5 Reasonable care and skill: be informed and prepared; take advice from suitably qualified people where needed.
6 Accountable: be able to show the charity is well run; keep clear records.
CC3 and CC29 practice points:
- Decisions: within powers, in good faith, well informed, relevant factors only; record significant decisions and reasons.
- Conflicts: declare early, before discussion; the conflicted trustee leaves the discussion, does not vote and is not counted in the quorum; managing the conflict is the responsibility of all the trustees; record what the conflict was, who it affected, when it was declared and how it was managed.
- Paying a trustee or a connected business needs specific authority (governing document, Commission or law).
- Collective responsibility: trustees decide jointly and all follow a decision even if they disagreed; dissent may be minuted; a chair has no extra powers beyond the governing document or delegated authority.`;
