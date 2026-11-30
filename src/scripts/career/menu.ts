/**
 * A disclosure menu: a button with `aria-controls` opens the panel it
 * names. Escape or a click outside closes it; Escape returns focus to the
 * button. Used by the career breadcrumb and the navbar's Work menu.
 */
export const wireMenu = (root: HTMLElement) => {
	const button = root.querySelector<HTMLButtonElement>("button[aria-controls]");
	const panel = button
		? document.getElementById(button.getAttribute("aria-controls") ?? "")
		: null;
	if (!button || !panel) return;

	const set = (open: boolean) => {
		button.setAttribute("aria-expanded", String(open));
		panel.hidden = !open;
	};

	button.addEventListener("click", () => set(panel.hidden));
	root.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !panel.hidden) {
			event.stopPropagation();
			set(false);
			button.focus();
		}
	});
	document.addEventListener("click", (event) => {
		if (!panel.hidden && !root.contains(event.target as Node)) set(false);
	});
	root.addEventListener("focusout", (event) => {
		const next = event.relatedTarget as Node | null;
		if (next && !root.contains(next)) set(false);
	});
};
