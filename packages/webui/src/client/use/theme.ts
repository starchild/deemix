import { useLayout } from "@/use/layout";
import { computed, ref, watch } from "vue";

const THEMES = {
	dark: "dark",
	light: "light",
	purple: "purple",
};

const initialTheme =
	localStorage.getItem("deemix-selectedTheme") ||
	document.documentElement.dataset.theme ||
	THEMES.dark;
const currentTheme = ref(initialTheme);

const { isOriginalLayout } = useLayout();

// Purple only exists in the original layout
const availableThemes = computed(() =>
	Object.values(THEMES).filter(
		(theme) => isOriginalLayout.value || theme !== THEMES.purple
	)
);

watch(currentTheme, (newTheme, oldTheme) => {
	// No operation needed
	if (oldTheme === newTheme) return;

	localStorage.setItem("deemix-selectedTheme", newTheme);
	document.documentElement.dataset.theme = newTheme;

	animateAllElements();
});

function animateAllElements() {
	// Animating everything to have a smoother theme switch
	const allElements = document.querySelectorAll("*");

	allElements.forEach((el) => {
		el.classList.add("changing-theme");
	});

	document.documentElement.addEventListener(
		"transitionend",
		function transitionHandler() {
			allElements.forEach((el) => {
				el.classList.remove("changing-theme");
			});

			document.documentElement.removeEventListener(
				"transitionend",
				transitionHandler
			);
		}
	);
}

watch(
	availableThemes,
	(themes) => {
		if (!themes.includes(currentTheme.value)) currentTheme.value = THEMES.dark;
	},
	{ immediate: true }
);

export const useTheme = () => ({
	availableThemes,
	currentTheme,
});
