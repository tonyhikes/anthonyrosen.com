/**
 * Work from Tony's shared portfolio (github.com/tonyhikes/portfolio).
 *
 * `portfolio.json` is written by `scripts/sync-portfolio.mjs personal`, which
 * runs before `dev` and `build`. Don't edit it by hand: change the entry in
 * the portfolio repo instead, and both sites pick it up.
 */
import data from "./portfolio.json";

/** `kind: "capture"` marks a full-page picture of the entry's website. */
export type PortfolioMedia = { src: string; alt: string; group?: string; kind?: "capture" };

export type PortfolioEntry = {
	id: string;
	title: string;
	type: string;
	sites: string[];
	order: number;
	client?: string;
	/** Group on the portfolio's "By company" view. */
	collection?: string;
	/** Which hat Tony wore. */
	hat?: string;
	year?: number;
	url?: string;
	role?: string;
	summary?: string;
	tags?: string[];
	media?: PortfolioMedia[];
	caseStudy?: {
		situation: string;
		did: string[];
		result: string;
		stat?: { value: string; label: string };
	};
};

/** Every entry shown on anthonyrosen.com, already in display order. */
export const portfolio = data as PortfolioEntry[];

/** Entries that link out to a live piece: the work samples list. */
export const workSamples = portfolio.filter(
	(entry): entry is PortfolioEntry & { url: string } => Boolean(entry.url),
);
