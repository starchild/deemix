import { computed, ref, watch } from "vue";

export const LAYOUTS = ["original", "full", "covers", "classic"] as const;
export type Layout = (typeof LAYOUTS)[number];

const DEFAULT_LAYOUT: Layout = "full";

// index.html has the same key and default, to avoid a flash of another layout
const STORAGE_KEY = "deemix-selectedLayout";

export function parseLayout(value: string | null | undefined): Layout {
	return LAYOUTS.includes(value as Layout) ? (value as Layout) : DEFAULT_LAYOUT;
}

/**
 * Keeps toasts clear of the sidebar, the selection bar and the downloads dock
 */
export function getToastOffset(layout: Layout, hasSlimSidebar: boolean) {
	if (layout === "full") return { x: "1rem", y: "4rem" };
	if (layout === "covers") return { x: "1rem", y: "5.5rem" };

	return { x: hasSlimSidebar ? "3rem" : "14rem", y: "0px" };
}

const currentLayout = ref<Layout>(
	parseLayout(globalThis.localStorage?.getItem(STORAGE_KEY))
);

watch(currentLayout, (layout) => {
	localStorage.setItem(STORAGE_KEY, layout);
	document.documentElement.dataset.layout = layout;
});

const isOriginalLayout = computed(() => currentLayout.value === "original");

export const useLayout = () => ({
	LAYOUTS,
	currentLayout,
	isOriginalLayout,
});
