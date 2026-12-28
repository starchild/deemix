<script setup lang="ts">
import { useI18n } from "vue-i18n";

interface Props {
	/** Best available quality, only set when there is no FLAC */
	quality?: string;
}

defineProps<Props>();

const { t } = useI18n();
</script>

<template>
	<span
		v-if="quality"
		class="quality-badge"
		:title="t('quality.noFlac', { quality })"
		>{{ t("quality.max", { quality }) }}</span
	>
</template>

<style>
.quality-badge {
	display: inline-block;
	flex: none;
	margin-left: 0.5rem;
	padding: 1px 6px;
	border: 1px solid currentColor;
	border-radius: 3px;
	font-size: 0.6875rem;
	font-weight: 600;
	line-height: 1.4;
	white-space: nowrap;
	opacity: 0.8;
}
</style>
