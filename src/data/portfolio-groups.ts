/**
 * How the portfolio's two-way index groups entries on this site.
 *
 * "By company" groups on each entry's `collection`; "By type" on its `type`.
 * Entries come from the shared portfolio (see `portfolio.ts`). The order here
 * is the order on the page. A collection or type that isn't listed still
 * shows, after the listed ones, with its own name as the label.
 */

export type PortfolioGroupDef = {
	/** The entry value this group collects (`collection` or `type`). */
	key: string;
	/** Short name for the contents panel. */
	label: string;
	/** Two letters for the folded contents rail. */
	abbr: string;
	/** Section heading. Falls back to `label`. */
	title?: string;
	/** One line under the section heading. */
	line?: string;
};

export const companyGroups: PortfolioGroupDef[] = [
	{
		key: "Bivy · ACR Electronics",
		label: "Bivy · ACR",
		abbr: "BV",
		line: "Satellite messenger, from certification to shelf.",
	},
	{
		key: "Kepro · Marketing",
		label: "Kepro · Marketing",
		abbr: "KM",
		line: "Reports, campaigns and decks for healthcare programs.",
	},
	{
		key: "Kepro · Proposal",
		label: "Kepro · Proposal",
		abbr: "KP",
		line: "The design system behind large proposal submissions.",
	},
	{
		key: "Science Magazine · Publishing",
		label: "Science · Publishing",
		abbr: "SC",
		line: "Ten years of publishing operations across six weekly journals.",
	},
	{
		key: "Projects",
		label: "Projects",
		abbr: "PJ",
		line: "Things I’m building on my own.",
	},
];

export const typeGroups: PortfolioGroupDef[] = [
	{ key: "proposal", label: "Proposals", abbr: "PR", line: "Covers, call outs, story flows and forms for large submissions." },
	{ key: "infographic", label: "Infographics and charts", abbr: "IN", line: "Charts, maps, timelines and diagrams." },
	{ key: "report", label: "Reports", abbr: "RE", line: "Long-form reports and whitepapers." },
	{ key: "print", label: "Print", abbr: "PT", line: "Fact sheets, newsletters, promos and magazine work." },
	{ key: "presentation", label: "Presentations", abbr: "DK", line: "Decks for leadership, partners and sales." },
	{ key: "campaign", label: "Campaigns", abbr: "CA", line: "Audience-facing campaign materials." },
	{ key: "video", label: "Video", abbr: "VI", line: "Product, social and influencer video." },
	{ key: "packaging", label: "Packaging", abbr: "PK", line: "Retail boxes and regulatory labeling." },
	{ key: "web", label: "Web and apps", abbr: "WA", line: "Sites, apps and product screens." },
	{ key: "writing", label: "Writing", abbr: "WR", line: "Newsletters and blog posts." },
	{ key: "social", label: "Social", abbr: "SO", line: "Posts for social channels." },
	{ key: "case-study", label: "Case studies", abbr: "CS" },
];

/** Singular name for one entry's type, for cards and the record panel. */
export const typeName: Record<string, string> = {
	proposal: "Proposal",
	infographic: "Infographic",
	report: "Report",
	print: "Print",
	presentation: "Presentation",
	campaign: "Campaign",
	video: "Video",
	packaging: "Packaging",
	web: "Web and app",
	writing: "Writing",
	social: "Social",
	"case-study": "Case study",
	other: "Other",
};

/**
 * Old portfolio links (`/#portfolio/<route>`) and what they open now, so links
 * already shared keep working. Section short links scroll to a group.
 */
export const legacyRoutes: Record<string, string> = {
	ppt: "powerpoint-presentations",
	hcqu: "hcqu-fact-sheets",
	pfizer: "pfizer-healthy-living",
	eap: "eap-promos",
	graphs: "graphs-and-demographics",
	forms: "forms-and-applications",
};

export const legacySections: Record<string, string> = {
	publishing: "Science Magazine · Publishing",
	marketing: "Kepro · Marketing",
	proposal: "Kepro · Proposal",
};

/**
 * Sites whose pages may show as a live, scrollable preview inside a piece's
 * focused view. Only list sites that allow being framed (no
 * `X-Frame-Options` or `frame-ancestors` block); others show a blank box.
 * YouTube and Instagram links always embed through their own players.
 */
export const framableHosts: string[] = ["alzamateurs.com", "newsletter.alzamateurs.com", "bivystick.com"];
