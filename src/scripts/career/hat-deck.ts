/**
 * The career pages' hat explorer: tabs and arrows pick a hat, the stack of
 * photo cards shuffles, and the new hat drops onto Anthony's head.
 *
 * Works on the markup rendered by `CareerHats.astro`. The motion is the one
 * from the design "Bivy hat by hat · D": going forward the front card drops
 * toward the viewer and returns at the back of the stack; going back the
 * rear card comes around to the front. The old hat leaves with its card;
 * the new one drops straight down onto the head, built like the homepage's
 * flight (`land` in many-hats/hat-stage.ts): a cut-out cap, the brim's
 * shadow, the hair it presses down, and the settle onto the hat-on
 * photograph. Reduced
 * motion switches instantly.
 */
import { createHatStage } from "../many-hats/hat-stage";
import { mount, reducedMotion, warm } from "../many-hats/shared";

/** How long the cards take to change places (ms). The hat-off photograph
 * must be still while the hat falls, so the hat launches only once the new
 * front card is at rest. */
const ADVANCE = { delay: 60, duration: 320 };
// the same total, so the hat falls at the same moment in both directions
const COME_AROUND = ADVANCE.delay + ADVANCE.duration;
/** A card arrives with only a gentle brake: with no long, slow tail, it is
 * seen to stop when it does stop, and the hat can fall at that moment. */
const ARRIVE = "cubic-bezier(.25,.5,.5,1)";
const LAUNCH = {
	forward: ADVANCE.delay + ADVANCE.duration,
	back: COME_AROUND,
	first: 200,
};
/** ms over which the bare head (and its loose hair) fades in on a card;
 * keep in step with the photograph's transition in CareerHats.astro. */
const BARE_IN = 300;
/** Card position by place in the stack (0 = front); keep in step with the
 * `[data-slot]` rules in CareerHats.astro. */
const SLOT = [
	"translateY(0) scale(1)",
	"translateY(-16px) scale(.9)",
	"translateY(-32px) scale(.8)",
	"translateY(-32px) scale(.8)",
];
const SLOT_OPACITY = [1, 1, 1, 0];
const LAST = SLOT.length - 1;
/** Where the front card goes as it leaves. */
const OUT = "translateY(22%) scale(1.06)";

mount("[data-career-hats]", (root) => {
	const all = <T extends Element>(selector: string) =>
		Array.from(root.querySelectorAll<T>(selector));
	const tabs = all<HTMLButtonElement>('[role="tab"]');
	const cards = all<HTMLElement>("[data-card]");
	const copies = all<HTMLElement>("[data-hat-copy]");
	const swaps = all<HTMLElement>("[data-swap]");
	const panel = root.querySelector<HTMLElement>('[role="tabpanel"]');
	const deck = root.querySelector<HTMLElement>("[data-deck]");
	const prev = root.querySelector<HTMLButtonElement>("[data-step='prev']");
	const next = root.querySelector<HTMLButtonElement>("[data-step='next']");
	// the hat is clipped by the tinted panel, so that is its flight area
	const area = root.querySelector<HTMLElement>("[data-hat-flight-area]");
	const count = tabs.length;
	if (count < 2 || cards.length !== count || !area || !deck) return;
	const hat = createHatStage(area);
	const posesOf = (card: HTMLElement) =>
		({
			assets: { poses: JSON.parse(card.dataset.poses ?? "{}") },
		}) as Parameters<typeof hat.land>[0];
	/** counts changes, so a landing overtaken by a newer one can tell */
	let turn = 0;

	let current = 0;
	const wrap = (index: number) => (index + count) % count;
	/**
	 * The cards from front to back. Only the front one shows a photograph
	 * (the rest are blank), so every change is the same single step: one card
	 * leaves or arrives at the front and is given the chosen hat, however far
	 * apart the two tabs are. That keeps the motion identical for every hat.
	 */
	let stack = [...cards];
	const slotIn = (order: HTMLElement[], card: HTMLElement) =>
		Math.min(order.indexOf(card), LAST);
	const layerOf = (card: HTMLElement) =>
		card.querySelector<HTMLImageElement>("[data-layer]");
	const hairOf = (card: HTMLElement) =>
		card.querySelector<HTMLImageElement>("[data-card-hair]") ?? undefined;
	const labelOf = (index: number) => tabs[wrap(index)].dataset.label ?? "";

	/** Put every control, card and block of copy in the state for `current`. */
	const render = () => {
		const tab = tabs[current];
		tabs.forEach((item, index) => {
			item.setAttribute("aria-selected", String(index === current));
			item.tabIndex = index === current ? 0 : -1;
		});
		stack.forEach((card, place) => {
			card.dataset.slot = String(Math.min(place, LAST));
			card.setAttribute("aria-hidden", String(place !== 0));
			const layer = layerOf(card);
			if (layer)
				layer.alt =
					place === 0 ? `Anthony wearing the ${labelOf(current)} hat` : "";
		});
		copies.forEach((copy) => {
			copy.hidden = copy.dataset.hatCopy !== tab.dataset.key;
		});
		root.style.setProperty("--hat-ink", tab.dataset.ink ?? "");
		root.style.setProperty("--hat-tint", tab.dataset.tint ?? "");
		root.style.setProperty("--hat-deep", tab.dataset.deep ?? "");
		panel?.setAttribute("aria-labelledby", tab.id);
		prev?.setAttribute("aria-label", `Previous hat: ${labelOf(current - 1)}`);
		next?.setAttribute("aria-label", `Next hat: ${labelOf(current + 1)}`);
	};

	/** Give a card the photograph and flying cap of a tab's hat. */
	const dress = (card: HTMLElement, tab: HTMLButtonElement) => {
		const layer = layerOf(card);
		const { key, worn, wornSrcset, poses } = tab.dataset;
		if (!layer || !key || !worn || !wornSrcset || !poses) return;
		card.dataset.card = key;
		card.dataset.poses = poses;
		card.style.setProperty("--deep", tab.dataset.deep ?? "");
		if (layer.getAttribute("srcset") !== wornSrcset) {
			layer.srcset = wornSrcset;
			layer.src = worn;
		}
	};

	/** Stop anything still moving, so a quick second click never leaves a
	 * hat on the wrong card. */
	const settle = () => {
		turn += 1;
		hat.halt();
		cards.forEach((card) => {
			card
				.getAnimations({ subtree: true })
				.forEach((animation) => animation.cancel());
			const layer = layerOf(card);
			if (layer) layer.style.opacity = "";
			const loose = hairOf(card);
			if (loose) loose.style.opacity = "";
		});
	};

	/** The hat drops onto the (bare) front card, launching after `delay`. */
	const landHat = (card: HTMLElement, delay: number, fadeIn = true) => {
		const layer = layerOf(card);
		if (!layer) return;
		const mine = turn;
		const wanted = () => mine === turn;
		// the bare head's loose hair arrives with its photograph, and stays
		// put on the card until the cap presses it down
		const loose = hairOf(card);
		if (loose && loose.style.opacity !== "1") {
			loose.style.opacity = "1";
			if (fadeIn)
				loose.animate([{ opacity: 0 }, { opacity: 1 }], {
					duration: BARE_IN,
					easing: "ease",
				});
		}
		hat
			.land(posesOf(card), layer, { from: "above", hair: loose, delay, wanted })
			// stopped in the air by a newer change, which has tidied up
			.catch(() => undefined);
	};

	const shuffle = (was: HTMLElement[], forward: boolean) => {
		const leaving = was[0];
		const front = stack[0];
		cards.forEach((card) => {
			const before = slotIn(was, card);
			const after = slotIn(stack, card);
			const a = SLOT[before];
			const b = SLOT[after];
			if (forward && card === leaving) {
				// the front card drops toward the viewer and fades, then
				// reappears at the back of the stack
				card.animate(
					[
						{ transform: a, opacity: 1, zIndex: 6 },
						{ transform: OUT, opacity: 0, zIndex: 6, offset: 0.42 },
						{ transform: b, opacity: 0, zIndex: 0, offset: 0.5 },
						{ transform: b, opacity: SLOT_OPACITY[after], zIndex: 0 },
					],
					{ duration: 820, easing: "cubic-bezier(.4,0,.2,1)" }
				);
				// it keeps its hat on until it is out of sight
				layerOf(card)?.animate(
					[
						{ opacity: 1 },
						{ opacity: 1, offset: 0.42 },
						{ opacity: 0, offset: 0.5 },
						{ opacity: 0 },
					],
					{ duration: 820 }
				);
			} else if (!forward && card === front) {
				// going back, the rear card fades out and drops in at the front
				card.animate(
					[
						{ transform: a, opacity: SLOT_OPACITY[before], zIndex: 0 },
						{ transform: a, opacity: 0, zIndex: 0, offset: 0.1 },
						{
							transform: OUT,
							opacity: 0,
							zIndex: 6,
							offset: 0.14,
							easing: ARRIVE,
						},
						{ transform: b, opacity: 1, zIndex: 6 },
					],
					{ duration: COME_AROUND }
				);
			} else if (before !== after) {
				card.animate(
					[
						{ transform: a, opacity: SLOT_OPACITY[before] },
						{ transform: b, opacity: SLOT_OPACITY[after] },
					],
					{
						duration: ADVANCE.duration,
						delay: forward ? ADVANCE.delay : 0,
						easing: ARRIVE,
					}
				);
			}
		});
		landHat(front, forward ? LAUNCH.forward : LAUNCH.back);
		swaps.forEach((element, order) => {
			element.getAnimations().forEach((animation) => animation.cancel());
			element.animate(
				[
					{ opacity: 0, transform: "translateY(12px)" },
					{ opacity: 1, transform: "none" },
				],
				{
					duration: 420,
					delay: 160 + order * 80,
					easing: "cubic-bezier(.2,.8,.2,1)",
					fill: "backwards",
				}
			);
		});
	};

	// The first hat lands when the cards come on screen.
	let stopWaiting = () => {};

	const go = (index: number, direction?: number, focus = false) => {
		const to = wrap(index);
		if (to === current) return;
		const from = current;
		const forward = (direction ?? (to > from ? 1 : -1)) > 0;
		current = to;
		stopWaiting();
		settle();
		// one step: the front card goes to the back, or the rear one comes
		// around to the front, and the card now in front gets the new hat
		const was = stack;
		stack = forward
			? [...was.slice(1), was[0]]
			: [was[was.length - 1], ...was.slice(0, -1)];
		dress(stack[0], tabs[to]);
		render();
		if (focus) tabs[to].focus();
		if (!reducedMotion()) shuffle(was, forward);
	};

	tabs.forEach((tab, index) => tab.addEventListener("click", () => go(index)));
	prev?.addEventListener("click", () => go(current - 1, -1));
	next?.addEventListener("click", () => go(current + 1, 1));
	root
		.querySelector('[role="tablist"]')
		?.addEventListener("keydown", (event) => {
			const moves: Record<string, [number, number]> = {
				ArrowRight: [current + 1, 1],
				ArrowLeft: [current - 1, -1],
				Home: [0, -1],
				End: [count - 1, 1],
			};
			const move = moves[(event as KeyboardEvent).key];
			if (!move) return;
			event.preventDefault();
			go(move[0], move[1], true);
		});

	render();

	/** Fetch the flying caps ahead of the first click, off the critical path. */
	const warmCaps = () =>
		window.setTimeout(() => {
			void hat.loadBare();
			cards.forEach((card) =>
				Object.values(posesOf(card).assets.poses)
					.slice(0, 3)
					.forEach((src) => void warm(src))
			);
		}, 1200);

	if (!reducedMotion() && "IntersectionObserver" in window) {
		const first = layerOf(cards[0]);
		const box = deck.getBoundingClientRect();
		const onScreen = box.top < window.innerHeight && box.bottom > 0;
		if (onScreen) {
			landHat(cards[0], LAUNCH.first, false);
			warmCaps();
		} else if (first) {
			// off screen: take the hat off now, so it can land when seen
			first.style.opacity = "0";
			const loose = hairOf(cards[0]);
			if (loose) loose.style.opacity = "1";
			const observer = new IntersectionObserver(
				(entries) => {
					if (!entries.some((entry) => entry.isIntersecting)) return;
					stopWaiting();
					landHat(cards[0], LAUNCH.first, false);
					warmCaps();
				},
				{ threshold: 0.6 }
			);
			observer.observe(deck);
			stopWaiting = () => {
				observer.disconnect();
				first.style.opacity = "";
				stopWaiting = () => {};
			};
		}
	}
});
