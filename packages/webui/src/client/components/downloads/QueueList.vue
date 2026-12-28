<script setup lang="ts">
import QueueItem from "@/components/downloads/QueueItem.vue";
import type { QueueGroups } from "@/utils/queue-groups";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

interface Props {
	groups: QueueGroups<any>;
	showTags: boolean;
}

const { groups } = defineProps<Props>();
const emit = defineEmits(["retry-download", "remove-item", "show-errors"]);

const { t } = useI18n();

const order = ["active", "attention", "waiting", "finished"] as const;
const visibleGroups = computed(() =>
	order.filter((name) => groups[name].length > 0)
);
</script>

<template>
	<section v-for="name in visibleGroups" :key="name" class="queue-group">
		<h3 class="queue-group__title">
			{{ t(`queue.${name}`) }}
			<span>{{ groups[name].length }}</span>
		</h3>
		<QueueItem
			v-for="item in groups[name]"
			:key="item.uuid"
			:queue-item="item"
			:show-tags="showTags"
			@show-errors="emit('show-errors', $event)"
			@remove-item="emit('remove-item', $event)"
			@retry-download="emit('retry-download', $event)"
		/>
	</section>
	<p v-if="visibleGroups.length === 0" class="queue-empty">
		{{ t("queue.empty") }}
	</p>
</template>

<style>
.queue-group {
	margin-bottom: 1rem;
}
.queue-group__title {
	display: flex;
	justify-content: space-between;
	padding: 0.25rem 0 0.5rem;
	font-size: 0.875rem;
	opacity: 0.8;
}
.queue-empty {
	padding: 2rem 0;
	text-align: center;
	opacity: 0.75;
}
</style>
