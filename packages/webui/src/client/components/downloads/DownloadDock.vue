<script setup lang="ts">
import QueueList from "@/components/downloads/QueueList.vue";
import type { QueueGroups } from "@/utils/queue-groups";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

interface Props {
	groups: QueueGroups<any>;
	showTags: boolean;
	clientMode: boolean;
}

const { groups } = defineProps<Props>();
const emit = defineEmits([
	"retry-download",
	"remove-item",
	"show-errors",
	"open-folder",
	"clean-queue",
	"cancel-queue",
]);

const { t } = useI18n();

const isOpen = ref(false);
const current = computed(() => groups.active[0]);
const next = computed(() => groups.waiting[0]);
const progress = computed(() => {
	if (!current.value) return 0;

	return current.value.status === "converting"
		? 100 - current.value.conversion
		: current.value.progress;
});

function updateFailed() {
	groups.attention.forEach((item) => emit("retry-download", item.uuid));
}
</script>

<template>
	<section class="download-dock" :aria-label="t('downloads')">
		<div v-if="isOpen" id="download_dock_queue" class="download-dock__queue">
			<div class="download-dock__actions">
				<button type="button" @click="emit('clean-queue')">
					{{ t("queue.clearFinished") }}
				</button>
				<button type="button" @click="emit('cancel-queue')">
					{{ t("queue.cancelAll") }}
				</button>
			</div>
			<QueueList
				:groups="groups"
				:show-tags="showTags"
				@show-errors="emit('show-errors', $event)"
				@remove-item="emit('remove-item', $event)"
				@retry-download="emit('retry-download', $event)"
			/>
		</div>

		<div class="download-dock__bar">
			<div v-if="current" class="download-dock__current">
				<img :src="current.cover" alt="" />
				<div>
					<strong>{{ current.title }}</strong>
					<span>
						{{
							t("queue.progress", {
								done: current.downloaded + current.failed,
								total: current.size,
							})
						}}
					</span>
					<div class="progress">
						<div class="determinate" :style="{ width: `${progress}%` }"></div>
					</div>
				</div>
			</div>
			<p v-else class="download-dock__current">{{ t("queue.idle") }}</p>

			<div class="download-dock__next">
				<template v-if="next">
					<strong>{{
						t("queue.waitingCount", { n: groups.waiting.length })
					}}</strong>
					<span>{{ t("queue.next", { title: next.title }) }}</span>
				</template>
			</div>

			<button
				v-if="groups.attention.length"
				type="button"
				class="download-dock__update"
				@click="updateFailed"
			>
				{{ t("queue.updateCount", { n: groups.attention.length }) }}
			</button>
			<button v-if="clientMode" type="button" @click="emit('open-folder')">
				{{ t("queue.openFolder") }}
			</button>
			<button
				type="button"
				:aria-expanded="isOpen"
				aria-controls="download_dock_queue"
				@click="isOpen = !isOpen"
			>
				{{ t(isOpen ? "queue.hide" : "queue.show") }}
			</button>
		</div>
	</section>
</template>

<style>
.download-dock {
	position: relative;
	display: none;
	background: var(--dock-background);
	color: var(--dock-text);
	border-top: 1px solid var(--table-highlight);
}
@media (min-width: 768px) {
	.download-dock {
		display: block;
	}
}
.download-dock__bar {
	display: flex;
	align-items: center;
	gap: 0.75rem;
	min-height: 5rem;
	padding: 0.75rem 1.5rem;
}
.download-dock button {
	min-height: 2.5rem;
	padding: 0 1rem;
	border: 1px solid currentColor;
	border-radius: 1.25rem;
	background: transparent;
	color: inherit;
	font-family: inherit;
	font-weight: 600;
	white-space: nowrap;
}
.download-dock__current {
	display: flex;
	align-items: center;
	gap: 0.875rem;
	width: 20rem;
	min-width: 0;
}
.download-dock__current > div {
	flex: 1;
	min-width: 0;
}
.download-dock__current img {
	width: 3.5rem;
	height: 3.5rem;
	border-radius: 3px;
}
.download-dock__bar strong,
.download-dock__bar span {
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.download-dock__bar span {
	font-size: 0.875rem;
	opacity: 0.85;
}
.download-dock__bar .progress {
	margin: 0.375rem 0 0;
	background: var(--table-highlight);
}
.download-dock__bar .progress .determinate {
	background: var(--dock-accent);
}
.download-dock__next {
	flex: 1;
	min-width: 0;
}
.download-dock button.download-dock__update {
	color: var(--accent-text);
}
.download-dock__queue {
	position: absolute;
	right: 1.5rem;
	bottom: calc(100% + 0.75rem);
	z-index: 30;
	width: min(26rem, calc(100vw - 3rem));
	max-height: min(34rem, calc(100vh - 14rem));
	padding: 1rem;
	overflow-y: auto;
	border: 1px solid var(--table-highlight);
	border-radius: 8px;
	background: var(--panels-background);
	color: var(--foreground);
	box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
}
.download-dock__actions {
	display: flex;
	gap: 0.5rem;
	margin-bottom: 1rem;
}
</style>
