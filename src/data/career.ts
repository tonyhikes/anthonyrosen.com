/**
 * Copy for the career pages (`/career/<slug>`), one entry per job.
 *
 * DRAFT copy for Tony's review: he approves every line before launch.
 * Every claim comes from his verified record (the website resume and the
 * ACR/Bivy master bullet library, "Ready" claims only). Nothing from the
 * library's "Hold for confirmation" list belongs here: no "20+ countries",
 * "8%", "four time zones", "CE" or "$50K".
 *
 * Gallery pieces are portfolio entry ids (see `portfolio.ts`); a piece can
 * sit under more than one hat.
 */
import type { HatRoleId } from "./many-hats-roles";

export type CareerCase = {
	title: string;
	/** one line on the closed card */
	line: string;
	/** the big figure on the card's tile, and what it counts */
	stat: { value: string; label: string };
	/** when it isn't the main job, e.g. "Freelance · 2025" */
	note?: string;
	situation: string;
	did: string[];
	result: string;
};

export type CareerHat = {
	/** matches the hat images in `many-hats-roles.ts` */
	key: HatRoleId;
	label: string;
	/** the role word, set large in the hat's color */
	word: string;
	/** the rest of the headline, after the word */
	rest: string;
	sub: string;
	did: string[];
	result: string;
	outcomes: string[];
	/**
	 * The hat's lead line told as a short story, shown in the white card under
	 * the hat panel. Hats without one show `outcomes` there instead.
	 */
	story?: {
		/** `lead` is set in the hat's color */
		headline: { lead: string; text: string };
		problem: string;
		move: string;
		proof: string;
	};
	/** more of what I did in this hat, under a homepage-style heading */
	list?: {
		word: string;
		rest: string;
		items: { title: string; sub: string }[];
	};
	cases: CareerCase[];
	/** portfolio entry ids, in order */
	gallery: string[];
	/** shown when the gallery has no public pieces */
	galleryNote?: string;
	/** text color on the paper (>= 4.5:1) */
	ink: string;
	/** pale wash behind the panel */
	tint: string;
	/** slightly deeper wash behind the portrait */
	deep: string;
};

export type Career = {
	slug: string;
	/** short name for breadcrumbs and menus */
	name: string;
	/** one line under the name in menus */
	meta: string;
	pageTitle: string;
	description: string;
	label: string;
	title: string;
	intro: string;
	facts: { label: string; value: string }[];
	/**
	 * A resume-style header (the job title, the company and quiet metadata)
	 * in place of the label, title, intro and featured image. The job title
	 * is the "Role" fact.
	 */
	resume?: {
		company: string;
		product?: string;
		summary: string;
		meta: { label: string; value: string }[];
	};
	featured: { src: string; alt: string; caption: string; position?: string };
	hatsTitle: string;
	hatsLine: string;
	/** "at Bivy", used in section headings */
	at: string;
	banner: { title: string; line: string; cta: string };
	/** the next-career link at the bottom */
	teaser: string;
	accent: string;
	hats: CareerHat[];
};

const COLORS = {
	product: { ink: "#234231", tint: "#e3ece5", deep: "#cfe0d3" },
	marketing: { ink: "#2b3352", tint: "#e5e7ef", deep: "#d1d5e4" },
	projects: { ink: "#622330", tint: "#f1e3e5", deep: "#e6ccd0" },
	operations: { ink: "#2a2b2f", tint: "#e8e7e3", deep: "#d7d5cf" },
} as const;

const bivy: Career = {
	slug: "bivy",
	name: "Bivy",
	meta: "ACR Electronics",
	pageTitle: "Bivy satellite messenger | Tony Rosen",
	description:
		"How I helped launch and sell the Bivy satellite messenger at ACR Electronics, across product, marketing, projects and operations.",
	label: "Career · ACR Electronics",
	title: "Bivy satellite messenger",
	intro:
		"Bivy is a satellite messenger for people who go where phones stop working. I helped take it from certification to customers, then ran the marketing that sold it. I joined ACR Electronics as Product Coordinator and was promoted to Product & Marketing Manager in November 2023.",
	facts: [
		{ label: "Role", value: "Product & Marketing Manager" },
		{ label: "Dates", value: "July 2021 – February 2025" },
		{
			label: "Worked with",
			value: "Engineering, Sales, Marketing, Customer Service",
		},
		{ label: "Tools", value: "WooCommerce, Google Ads, GA4, Trello" },
	],
	resume: {
		company: "ACR Electronics, Inc.",
		product: "Bivy satellite messenger",
		summary:
			"I helped take a satellite messenger from certification to customers, then ran the marketing that sold it.",
		meta: [
			{ label: "Dates", value: "July 2021 – February 2025" },
			{ label: "Promoted", value: "From Product Coordinator, November 2023" },
			{
				label: "Location",
				value: "Salt Lake City, UT (mostly hybrid, some remote)",
			},
			{ label: "Headquarters", value: "Fort Lauderdale, FL" },
		],
	},
	featured: {
		src: "/portfolio-media/captures/bivy-marketing-site.jpg",
		alt: "The Bivy website's home page",
		caption: "The Bivy website, which I managed and moved to WooCommerce.",
		position: "center top",
	},
	hatsTitle: "The hats I wore",
	hatsLine: "Different hats, same job: getting a launch out the door.",
	at: "at Bivy",
	banner: {
		title: "Every Bivy piece is in the portfolio.",
		line: "Websites, videos, articles and social posts, grouped by company or by type.",
		cta: "Open the portfolio",
	},
	teaser: "A satellite messenger, from certification to sales",
	accent: COLORS.product.ink,
	hats: [
		{
			key: "product",
			label: "Product",
			word: "Product",
			rest: "certified, documented and ready to sell.",
			sub: "Certification, manuals and the plain-language guides that made a technical device easy to own.",
			did: [
				"Coordinated FCC and ISED certification for launch in the U.S. and Canada.",
				"Developed manuals, instructions and diagrams customers could use from setup on.",
				"Turned recurring support questions into clearer FAQs, tutorials and product follow-ups.",
			],
			result:
				"Bivy launched in the U.S. and Canada with its certification, manuals and guides in place.",
			outcomes: [
				"FCC and ISED certification coordinated for launch in the U.S. and Canada.",
				"One product story, carried across the website, packaging, manuals and sales materials.",
				"Support questions fed back into FAQs, tutorials and the product team's list.",
			],
			story: {
				headline: {
					lead: "Coordinated",
					text: "FCC and ISED certification for launch in the U.S. and Canada.",
				},
				problem:
					"Bivy sends messages by satellite. It couldn’t be sold in the U.S. or Canada until it cleared FCC and ISED certification.",
				move: "I kept Engineering, the manufacturer and the testing partners on one schedule, and kept the documents, labels and product materials in step with each requirement.",
				proof: "Bivy was ready to launch in both countries.",
			},
			list: {
				word: "Products",
				rest: "ready for a global launch.",
				items: [
					{
						title: "One launch story for every team",
						sub: "Turned what the product could do into launch messaging, web content, packaging and sales materials, so Engineering, Sales, Marketing and Customer Service told the same story.",
					},
					{
						title: "A value story for two audiences",
						sub: "Off-grid messaging, location, group coordination and worker safety, written for consumers and enterprise buyers.",
					},
					{
						title: "Support questions, answered once",
						sub: "Turned recurring questions into FAQs, tutorials, manuals, web content and onboarding guides.",
					},
					{
						title: "Two product websites",
						sub: "Managed content and page updates for bivystick.com and acrartex.com.",
					},
				],
			},
			cases: [
				{
					title: "From certification to launch",
					line: "A radio device can't go on sale until regulators sign off.",
					stat: {
						value: "FCC + ISED",
						label: "certification for two countries",
					},
					situation:
						"Bivy sends messages by satellite, so it couldn't be sold in the U.S. or Canada until it cleared FCC and ISED certification.",
					did: [
						"Coordinated Engineering, the manufacturer and testing partners around one certification schedule.",
						"Kept the documentation, labels and product materials in step with each requirement.",
						"Tracked every open item until both approvals were ready for launch.",
					],
					result: "Bivy was ready to launch in the U.S. and Canada.",
				},
				{
					title: "A subscription bundle that became the pitch",
					line: "Pay monthly for a messenger that works out of the box.",
					stat: { value: "Lead", label: "message on the Bivy homepage" },
					note: "Freelance · 2025",
					situation:
						"Customers bought the device first and activated service later. ACR asked me back after I left to define a simpler offer.",
					did: [
						"Wrote the product requirements for a WooCommerce subscription that bundled a pre-activated Bivy Stick with monthly service.",
						"Connected purchase, activation, billing, onboarding and support with Engineering, the developer and Customer Service.",
						"Prepared the FAQs, tutorials and support guidance for launch.",
					],
					result:
						"The bundle became the lead message on the Bivy homepage and ACR's main retail sales strategy.",
				},
			],
			gallery: [
				"product-explainer-video",
				"3d-product-visualization",
				"tutorial-video",
			],
			...COLORS.product,
		},
		{
			key: "marketing",
			label: "Marketing",
			word: "Marketing",
			rest: "that spent less and still sold.",
			sub: "Paid search, Amazon, email and video, on a budget of about $250K a year.",
			did: [
				"Managed a marketing budget of about $250K a year across media, production and vendors.",
				"Ran Google Ads and Amazon advertising, and wrote the emails that carried each launch.",
				"Produced tutorial and commercial videos that explained the product in plain terms.",
			],
			result:
				"Cut agency spend 30–40% while keeping return on ad spend at 4.5x or better, and got sales back to plan within three months.",
			outcomes: [
				"Agency spend cut 30–40%, with return on ad spend held at 4.5x or better.",
				"Sales back to plan within three months.",
				"Amazon added as a sales channel, with listings and advertising I managed.",
			],
			story: {
				headline: {
					lead: "Cut",
					text: "agency spend 30–40% on a ~$250K budget while keeping return on ad spend at 4.5x or better.",
				},
				problem:
					"Sales had slipped behind plan, and some of the work we paid agencies for wasn’t earning its keep.",
				move: "I measured every agency against our sales goals, brought the underperforming work in-house, and kept paid search, Amazon and email running while it moved.",
				proof: "Sales were back to plan within three months.",
			},
			list: {
				word: "Marketing",
				rest: "that drives growth.",
				items: [
					{
						title: "A yearly budget, managed end to end",
						sub: "Balanced paid media, production, vendors and channels, using results to decide where the money went.",
					},
					{
						title: "Bivy on Amazon, too",
						sub: "Built Amazon listings and ran Amazon ads alongside our own store, with one product story across both.",
					},
					{
						title: "Email from first look to renewal",
						sub: "Wrote and coordinated email for acquisition, product education, onboarding, retention and launches.",
					},
					{
						title: "Video that explains",
						sub: "Produced tutorial and commercial videos that made a technical product easy to understand.",
					},
				],
			},
			cases: [
				{
					title: "Doing more with a $250K budget",
					line: "Less spent on agencies, with returns held and sales back on plan.",
					stat: { value: "30–40%", label: "less spent on agencies" },
					situation:
						"Sales had slipped behind plan, and some of the work we paid agencies for wasn't earning its keep.",
					did: [
						"Measured each agency's results against our sales goals.",
						"Brought the underperforming work in-house.",
						"Kept paid search, Amazon and email running while the work moved.",
					],
					result:
						"Agency spend fell 30–40%, return on ad spend stayed at 4.5x or better, and sales were back to plan within three months.",
				},
			],
			gallery: [
				"bivy-marketing-site",
				"bivy-smartphone-blog-post",
				"founder-story-video",
				"user-interview-video",
				"social-short-video",
				"bivy-influencer-heykiera",
				"bivy-video-post",
				"bivy-social-post",
			],
			...COLORS.marketing,
		},
		{
			key: "projects",
			label: "Projects",
			word: "Projects",
			rest: "that kept every team on one plan.",
			sub: "Daily stand-ups, weekly sprints and one shared view of who owned what.",
			did: [
				"Ran daily stand-ups and weekly sprints across Engineering, Sales, Marketing and Customer Service.",
				"Coordinated launches for hardware, the app and subscriptions across web, email, retail and packaging.",
				"Managed the online store's move from BigCommerce to WooCommerce, through testing and launch.",
			],
			result:
				"Hardware, app and subscription launches reached web, email, retail and packaging from one shared plan.",
			outcomes: [
				"One operating rhythm for Engineering, Sales, Marketing and Customer Service.",
				"The online store moved from BigCommerce to WooCommerce.",
				"Launches for hardware, the app and subscriptions, coordinated across every channel.",
			],
			story: {
				headline: {
					lead: "Ran",
					text: "daily stand-ups and weekly sprints across Engineering, Sales, Marketing and Customer Service.",
				},
				problem:
					"Hardware, the app and subscriptions all shipped through the same small teams, and work kept risking falling between them.",
				move: "I set one rhythm: a short stand-up every day, a sprint every week, and Trello boards that showed owners, blockers and next steps.",
				proof: "Every team worked from the same plan, launch to launch.",
			},
			list: {
				word: "Projects",
				rest: "that get the details right.",
				items: [
					{
						title: "Launches across the whole product",
						sub: "Coordinated go-to-market work for Bivy’s hardware, software, app and subscriptions.",
					},
					{
						title: "A new online store",
						sub: "Managed the move from BigCommerce to WooCommerce, from catalog and content through testing and launch.",
					},
					{
						title: "One view of everything in flight",
						sub: "Set up intake, priorities and approvals for digital, product, campaign and support work.",
					},
					{
						title: "A bridge between teams",
						sub: "Linked Engineering, Customer Service, Sales, Marketing, manufacturing and outside partners, so nothing fell between them.",
					},
				],
			},
			cases: [
				{
					title: "Moving the store to WooCommerce",
					line: "A new home for the storefront, without losing the store.",
					stat: {
						value: "1",
						label: "storefront, moved to a more flexible platform",
					},
					situation:
						"Bivy sold online through BigCommerce, and the business needed a more flexible platform for a connected product.",
					did: [
						"Turned business needs into a plan the developers could build from.",
						"Organized the catalog and content work, then the testing.",
						"Followed the launch through until the new store was running.",
					],
					result: "Bivy's storefront moved onto WooCommerce.",
				},
			],
			gallery: ["bivy-marketing-site", "tutorial-video", "founder-story-video"],
			...COLORS.projects,
		},
		{
			key: "operations",
			label: "Operations",
			word: "Operations",
			rest: "that kept a small team running.",
			sub: "Inventory, hiring and sales materials: the work beyond the job description.",
			did: [
				"Watched inventory with manufacturing, sales and fulfillment, so launches matched what was in stock.",
				"Hired and onboarded a web and server developer to bring site work in-house.",
				"Built the pitch decks, feature sheets and training that Sales and partners used.",
			],
			result:
				"The team gained in-house web capacity, and Sales had the materials to sell Bivy.",
			outcomes: [
				"A web and server developer hired, onboarded and working on the site.",
				"Customer-facing work lined up with what was actually in stock.",
				"Pitch decks, feature sheets and training for Sales and partners.",
			],
			story: {
				headline: {
					lead: "Hired",
					text: "and onboarded a web and server developer, bringing site and store work in-house.",
				},
				problem:
					"The website and store needed steady technical help, and the team didn’t have it.",
				move: "I made the case for the role, hired and onboarded the developer, and built the job into our website and commerce workflow.",
				proof: "The team could maintain and ship its own web work.",
			},
			list: {
				word: "Operations",
				rest: "that scale for less.",
				items: [
					{
						title: "Launches that matched the stock",
						sub: "Tracked inventory with manufacturing, quality, Sales, Marketing and fulfillment, so customer-facing work matched what we had.",
					},
					{
						title: "Everything Sales needed",
						sub: "Pitch decks, presentations, feature sheets, brochures, comparisons, manuals, tutorials and training.",
					},
					{
						title: "A smoother life after purchase",
						sub: "Improved returns, retention, onboarding and customer education using the issues support heard most.",
					},
					{
						title: "The office, too",
						sub: "Ran the office and day-to-day operations alongside product and marketing.",
					},
				],
			},
			cases: [
				{
					title: "Bringing web work in-house",
					line: "Hiring the help the website needed.",
					stat: { value: "1", label: "developer hired and onboarded" },
					situation:
						"The website and store needed steady technical support that the team didn't have.",
					did: [
						"Made the case for a dedicated web and server developer.",
						"Hired and onboarded the developer.",
						"Built the role into the website and commerce workflow.",
					],
					result: "The team could maintain and ship its own web work.",
				},
			],
			gallery: ["tutorial-video", "product-explainer-video"],
			...COLORS.operations,
		},
	],
};

const kepro: Career = {
	slug: "kepro",
	name: "Kepro Healthcare",
	meta: "Proposals and marketing",
	pageTitle: "Kepro Healthcare | Tony Rosen",
	description:
		"How I ran production for 30+ healthcare proposals and coordinated a campaign in 25 languages at Kepro.",
	label: "Career · Kepro Healthcare",
	title: "Healthcare proposals and a global campaign",
	intro:
		"Kepro manages healthcare quality and care-management programs. I directed production for more than 30 of its proposals and coordinated campaign materials in 25 languages across 88 countries, where accuracy and deadlines both mattered.",
	facts: [
		{ label: "Role", value: "Proposal & Marketing Coordinator (contract)" },
		{ label: "Dates", value: "April 2019 – June 2021" },
		{
			label: "Worked with",
			value: "Subject-matter experts, writers, design, reviewers",
		},
		{ label: "Tools", value: "InDesign, Word, PowerPoint" },
	],
	featured: {
		src: "/portfolio-media/powerpoint-presentations/01.jpeg",
		alt: "A slide from a Kepro presentation",
		caption: "From the presentation decks I produced at Kepro.",
		position: "center",
	},
	hatsTitle: "The hats I wore",
	hatsLine:
		"Two hats, the same discipline: get it right, and get it in on time.",
	at: "at Kepro",
	banner: {
		title: "Every Kepro piece is in the portfolio.",
		line: "Proposals, reports, decks, fact sheets and infographics, grouped by company or by type.",
		cta: "Open the portfolio",
	},
	teaser: "Healthcare proposals and a campaign in 25 languages",
	accent: COLORS.projects.ink,
	hats: [
		{
			key: "projects",
			label: "Proposals",
			word: "Proposals",
			rest: "for 30+ healthcare bids, each on a deadline that didn't move.",
			sub: "Experts, writers, design and approvals, pulled into one schedule with a fixed due date.",
			did: [
				"Directed production for 30+ healthcare proposals, from kickoff to submission.",
				"Coordinated subject-matter experts, design, reviews and approvals against fixed deadlines.",
				"Built templates, timelines and a content library with version control.",
			],
			result:
				"Reusable templates and the content library cut turnaround 30–40%.",
			outcomes: [
				"Production directed for 30+ healthcare proposals.",
				"Turnaround cut 30–40% with templates and a shared content library.",
				"Approved content kept current and ready for the next submission.",
			],
			cases: [
				{
					title: "A system for proposals",
					line: "Templates and a library, so each submission started ahead.",
					stat: { value: "30–40%", label: "faster turnaround" },
					situation:
						"Large healthcare RFPs come with strict rules and fixed deadlines, and every one pulled in experts from across the company.",
					did: [
						"Built reusable templates, timelines and collaboration workflows.",
						"Kept a central content library with version control, drawing on the RFP content database.",
						"Ran each proposal's experts, writing, design and approvals to its due date.",
					],
					result:
						"Turnaround fell 30–40%, with less rework from one proposal to the next.",
				},
			],
			gallery: [
				"covers",
				"story-flows",
				"call-outs",
				"timelines",
				"infographics",
				"org-charts",
				"flow-charts",
				"graphs-and-demographics",
				"forms-and-applications",
				"maps",
			],
			...COLORS.projects,
		},
		{
			key: "marketing",
			label: "Marketing",
			word: "Marketing",
			rest: "that read clearly in 25 languages.",
			sub: "Reports, decks, fact sheets and campaign pieces for healthcare audiences.",
			did: [
				"Produced brochures, flyers, infographics, presentations and web content.",
				"Coordinated localized print and digital materials in 25 languages across 88 countries.",
				"Kept every translation tied to the approved source.",
			],
			result:
				"One campaign reached 88 countries in 25 languages, all from the same approved source.",
			outcomes: [
				"Campaign materials in 25 languages across 88 countries.",
				"Annual reports, decks and fact sheets in a consistent, repeatable format.",
				"Translations that stayed true to the approved source.",
			],
			cases: [
				{
					title: "One campaign, 25 languages",
					line: "The same approved message, in every market.",
					stat: { value: "88", label: "countries reached" },
					situation:
						"A healthcare campaign had to reach readers in 88 countries, in their own languages, without drifting from the approved content.",
					did: [
						"Coordinated localized print and digital materials in 25 languages.",
						"Checked every version against the approved source.",
						"Kept translators, design and reviewers on one schedule.",
					],
					result: "The campaign went out in 25 languages across 88 countries.",
				},
			],
			gallery: [
				"pfizer-healthy-living",
				"annual-reports",
				"powerpoint-presentations",
				"whitepaper",
				"hcqu-fact-sheets",
				"newsletters",
				"eap-promos",
			],
			...COLORS.marketing,
		},
	],
};

const aaas: Career = {
	slug: "aaas",
	name: "Science Magazine",
	meta: "AAAS",
	pageTitle: "Science Magazine | Tony Rosen",
	description:
		"Ten years of weekly production at Science Magazine (AAAS), four journal launches and a mobile app for 30,000+ readers.",
	label: "Career · AAAS",
	title: "Science Magazine",
	intro:
		"For ten years I helped get Science out the door every week, on deadlines that never moved. Along the way I helped launch four new journals and a mobile app for more than 30,000 readers.",
	facts: [
		{ label: "Role", value: "Senior Content Specialist" },
		{ label: "Dates", value: "July 2008 – August 2018" },
		{
			label: "Worked with",
			value: "Editorial, design, development, an outside vendor",
		},
		{ label: "Tools", value: "InDesign, XML" },
	],
	featured: {
		src: "/portfolio-media/publishing-operations/3.jpg",
		alt: "A feature spread from Science",
		caption: "A feature spread from Science.",
		position: "center",
	},
	hatsTitle: "The hats I wore",
	hatsLine: "Three hats, one deadline that came around every week.",
	at: "at Science",
	banner: {
		title: "My Science work is in the portfolio.",
		line: "Covers, spreads, the journals and the workflow behind them.",
		cta: "Open the portfolio",
	},
	teaser: "Ten years of weekly deadlines, four journal launches",
	accent: COLORS.marketing.ink,
	hats: [
		{
			key: "operations",
			label: "Operations",
			word: "Operations",
			rest: "that shipped an issue every single week.",
			sub: "Editorial, design, development and an outside vendor, all on one schedule.",
			did: [
				"Managed weekly production of the digital issue and its announcement email.",
				"Introduced shared schedules and production tracking across four departments.",
				"Checked layouts against house style and clearance rules before release.",
			],
			result:
				"Shared schedules ended publication delays and made it clear who owned each step.",
			outcomes: [
				"A weekly digital issue, on time, for ten years.",
				"Publication delays eliminated with shared schedules and tracking.",
				"Layouts checked for style and accuracy before every release.",
			],
			cases: [
				{
					title: "Every week, on time",
					line: "Four departments, one schedule, no delays.",
					stat: { value: "Weekly", label: "for ten years" },
					situation:
						"Science publishes every week, and its digital issue depended on editorial, design, development and an outside vendor finishing in order.",
					did: [
						"Introduced shared schedules and production tracking.",
						"Made each step's owner and next step visible to all four departments.",
						"Ran style and clearance checks before each release.",
					],
					result:
						"Publication delays stopped, and everyone could see who owned what.",
				},
			],
			gallery: [
				"science-weekly-journals",
				"science-publishing-workflow",
				"science-production-scale",
				"science-magazine-cover",
				"science-feature-spreads",
			],
			...COLORS.operations,
		},
		{
			key: "projects",
			label: "Projects",
			word: "Projects",
			rest: "that launched four new journals.",
			sub: "Science Translational Medicine first, then three more, on a modern InDesign and XML workflow.",
			did: [
				"Helped launch Science Translational Medicine and three later journals.",
				"Modernized publishing workflows with Adobe InDesign and XML.",
				"Wrote guides and screencasts, and trained colleagues on the new tools.",
			],
			result: "Four journals launched on the workflow I helped modernize.",
			outcomes: [
				"Science Translational Medicine and three later journals launched.",
				"Publishing workflows modernized with InDesign and XML.",
				"Colleagues trained with written guides and screencasts.",
			],
			cases: [
				{
					title: "Launching new journals",
					line: "New titles, built on a modern workflow from the start.",
					stat: { value: "4", label: "journals launched" },
					situation:
						"Science was adding journals, starting with Science Translational Medicine, and the old production workflow wasn't built for that.",
					did: [
						"Helped move publishing onto Adobe InDesign and XML.",
						"Set up the new journals on that workflow.",
						"Wrote guides and screencasts, and trained the team.",
					],
					result: "Four journals launched on the modernized workflow.",
				},
			],
			gallery: [
				"science-weekly-journals",
				"science-publishing-workflow",
				"science-feature-spreads",
			],
			...COLORS.projects,
		},
		{
			key: "marketing",
			label: "Digital",
			word: "Digital",
			rest: "that put Science on 30,000+ phones.",
			sub: "A mobile app launch, plus the weekly digital issue and its email.",
			did: [
				"Coordinated a mobile-responsive app launch for 30,000+ readers.",
				"Protected the schedule, usability, accuracy and look through launch.",
				"Managed the digital issue's weekly announcement email.",
			],
			result: "The app launched to more than 30,000 readers.",
			outcomes: [
				"A mobile app launched to 30,000+ readers.",
				"The digital issue and its email, every week.",
				"Usability, accuracy and design held to Science's standard.",
			],
			cases: [
				{
					title: "The Science app",
					line: "Science, made for reading on a phone.",
					stat: { value: "30,000+", label: "readers at launch" },
					situation:
						"Readers wanted Science on their phones, and the app had to meet the magazine's standards for accuracy and design.",
					did: [
						"Coordinated the design and editorial teams through the launch.",
						"Kept schedule, usability, technical accuracy and visual quality on track.",
						"Lined the app up with the weekly issue.",
					],
					result: "The app launched to more than 30,000 readers.",
				},
			],
			gallery: [
				"science-magazine-app",
				"science-magazine-cover",
				"science-feature-spreads",
			],
			...COLORS.marketing,
		},
	],
};

/** In page order: the breadcrumb menu, Work menu and next links follow it. */
export const careers: Career[] = [bivy, kepro, aaas];
