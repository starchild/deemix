<script setup lang="ts">
import { getSettingsData } from "@/data/settings";
import { pinia } from "@/stores";
import { useAppInfoStore } from "@/stores/appInfo";
import { computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const appInfoStore = useAppInfoStore(pinia);

const qualities = [
	{ value: 9, label: "FLAC" },
	{ value: 3, label: "320" },
	{ value: 1, label: "128" },
];

const activeQuality = computed(
	() => appInfoStore.qualityOverride ?? appInfoStore.preferredQuality
);

onMounted(async () => {
	const { settingsData } = await getSettingsData();
	appInfoStore.setPreferredQuality(Number((settingsData as any).maxBitrate));
});
</script>

<template>
	<div class="quality-picker" role="group" :aria-label="t('quality.hint')">
		<span class="quality-picker__label">{{ t("quality.label") }}</span>
		<button
			v-for="quality in qualities"
			:key="quality.value"
			type="button"
			class="quality-picker__option"
			:aria-pressed="activeQuality === quality.value"
			:title="t('quality.hint')"
			@click="appInfoStore.setQualityOverride(quality.value)"
		>
			{{ quality.label }}
		</button>
	</div>
</template>

<style>
.quality-picker {
	display: flex;
	flex: none;
	align-items: center;
	gap: 2px;
}
.quality-picker__label {
	margin-right: 0.5rem;
	font-size: 0.875rem;
	opacity: 0.8;
}
.quality-picker__option {
	min-width: 3rem;
	height: 2.25rem;
	padding: 0 0.625rem;
	border-radius: 4px;
	background: var(--secondary-background);
	color: var(--foreground);
	font-family: inherit;
	font-size: 0.875rem;
	font-weight: 600;
}
.quality-picker__option[aria-pressed="true"] {
	background: var(--foreground);
	color: var(--main-background);
}
@media (max-width: 1199px) {
	.quality-picker__label {
		display: none;
	}
}
</style>
