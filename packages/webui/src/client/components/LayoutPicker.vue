<script setup lang="ts">
import { useLayout } from "@/use/layout";
import { useI18n } from "vue-i18n";

interface Props {
	/** Shows the name and description of each layout */
	detailed?: boolean;
}

const { detailed = false } = defineProps<Props>();

const { t } = useI18n();
const { LAYOUTS, currentLayout } = useLayout();

// Filled areas of a 24x18 sketch of each layout
const sketches = {
	original: "M1 1h5v16H1z M19 1h4v16h-4z",
	full: "M1 1h22v4H1z M17 7h6v10h-6z",
	covers: "M1 13h22v4H1z M2 2h5v5H2z M9.5 2h5v5h-5z M17 2h5v5h-5z",
	classic:
		"M1 1h4v16H1z M19 1h4v16h-4z M7 3h10v1.5H7z M7 7h10v1.5H7z M7 11h10v1.5H7z",
};
</script>

<template>
	<div
		class="layout-picker"
		:class="{ 'layout-picker--detailed': detailed }"
		role="group"
		:aria-label="t('layouts.title')"
	>
		<button
			v-for="layout of LAYOUTS"
			:key="layout"
			type="button"
			class="layout-picker__option"
			:aria-pressed="currentLayout === layout"
			:aria-label="t(`layouts.${layout}.name`)"
			:title="t(`layouts.${layout}.name`)"
			@click="currentLayout = layout"
		>
			<svg viewBox="0 0 24 18" aria-hidden="true">
				<rect x="0.5" y="0.5" width="23" height="17" rx="2" />
				<path :d="sketches[layout]" />
			</svg>
			<span v-if="detailed" class="layout-picker__text">
				<strong>{{ t(`layouts.${layout}.name`) }}</strong>
				<span>{{ t(`layouts.${layout}.description`) }}</span>
			</span>
		</button>
	</div>
</template>

<style>
.layout-picker {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 0.25rem;
}
.layout-picker__option {
	display: flex;
	align-items: center;
	padding: 5px;
	border: 1px solid transparent;
	border-radius: 4px;
	background: transparent;
	color: var(--foreground);
	font-family: inherit;
	text-align: left;
}
.layout-picker__option svg {
	flex: none;
	width: 24px;
	height: 18px;
	opacity: 0.65;
}
.layout-picker__option rect {
	fill: none;
	stroke: currentColor;
}
.layout-picker__option path {
	fill: currentColor;
}
.layout-picker__option:hover svg,
.layout-picker__option[aria-pressed="true"] svg {
	opacity: 1;
}
.layout-picker__option[aria-pressed="true"] {
	border-color: var(--primary-color);
}

.layout-picker--detailed {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
	gap: 0.75rem;
}
.layout-picker--detailed .layout-picker__option {
	gap: 1rem;
	padding: 1rem;
	border-color: var(--table-highlight);
	border-width: 2px;
}
.layout-picker--detailed .layout-picker__option[aria-pressed="true"] {
	border-color: var(--primary-color);
}
.layout-picker--detailed svg {
	width: 56px;
	height: 42px;
}
.layout-picker__text strong,
.layout-picker__text span {
	display: block;
}
.layout-picker__text span {
	margin-top: 0.25rem;
	font-size: 0.875rem;
	opacity: 0.8;
}
</style>
