<script setup lang="ts">
import BaseLoadingPlaceholder from "@/components/globals/BaseLoadingPlaceholder.vue";
import QualityBadge from "@/components/globals/QualityBadge.vue";
import PreviewControls from "@/components/globals/PreviewControls.vue";
import ResultsError from "@/components/search/ResultsError.vue";
import { formatTitle } from "@/data/search";
import { emitter } from "@/utils/emitter";
import { convertDuration } from "@/utils/utils";
import { useTrackQualities } from "@/use/track-qualities";
import { aggregateDownloadLinks, sendAddToQueue } from "@/utils/downloads";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

interface Props {
	viewInfo?: {
		error: string;
		data: any[];
		hasLoaded: boolean;
	};
	itemsToShow?: number;
	wantHeaders?: boolean;
}

const { viewInfo, itemsToShow = 6, wantHeaders = false } = defineProps<Props>();

const { t } = useI18n();

const tracks = computed(() => viewInfo?.data?.slice(0, itemsToShow) ?? []);
const qualities = useTrackQualities(() => tracks.value.map((t) => t.trackID));

const selectedLinks = ref<string[]>([]);
// Leaves out links of previous searches
const selectedTracks = computed(() =>
	tracks.value.filter((track) => selectedLinks.value.includes(track.trackLink))
);
const areAllSelected = computed(
	() =>
		tracks.value.length > 0 &&
		selectedTracks.value.length === tracks.value.length
);

function toggleAll() {
	selectedLinks.value = areAllSelected.value
		? []
		: tracks.value.map((track) => track.trackLink);
}

function downloadSelected() {
	sendAddToQueue(
		aggregateDownloadLinks(
			selectedTracks.value.map((track) => ({ link: track.trackLink }))
		)
	);
	selectedLinks.value = [];
}

const playPausePreview = (e: MouseEvent) => {
	emitter.emit("trackPreview:playPausePreview", e);
};
</script>

<template>
	<section>
		<BaseLoadingPlaceholder v-if="!viewInfo?.hasLoaded" />

		<template v-else>
			<ResultsError v-if="viewInfo.error" :error="viewInfo.error" />
			<div v-else-if="viewInfo.data.length === 0">
				<h1 class="text-center">{{ t("search.noResultsTrack") }}</h1>
			</div>

			<table v-else class="table--tracks table w-full">
				<thead v-if="wantHeaders">
					<tr class="capitalize">
						<th class="h-12 w-8 pb-3">
							<input
								type="checkbox"
								class="cursor-pointer"
								:aria-label="t('selection.selectAll')"
								:checked="areAllSelected"
								@change="toggleAll"
							/>
						</th>
						<th class="h-12 pb-3" colspan="2">
							{{ t("globals.listTabs.title", 1) }}
						</th>
						<th class="h-12 pb-3">{{ t("globals.listTabs.artist", 1) }}</th>
						<th class="h-12 pb-3">{{ t("globals.listTabs.album", 1) }}</th>
						<th class="h-12 pb-3">
							<i class="material-icons">timer</i>
						</th>
						<th class="h-12 pb-3" style="width: 3.5rem"></th>
					</tr>
				</thead>

				<tbody>
					<tr
						v-for="track in tracks"
						:key="track.trackLink"
						:class="{
							'table__row--selected': selectedLinks.includes(track.trackLink),
						}"
					>
						<td class="w-8">
							<input
								v-model="selectedLinks"
								type="checkbox"
								class="cursor-pointer"
								:value="track.trackLink"
								:aria-label="
									t('selection.selectTrack', { title: formatTitle(track) })
								"
							/>
						</td>
						<td class="table__icon table__icon--big">
							<span
								class="relative inline-block cursor-pointer rounded"
								:data-preview="track.trackPreview"
								@click="playPausePreview($event)"
							>
								<PreviewControls v-if="track.trackPreview" />

								<img class="coverart rounded" :src="track.albumPicture" />
							</span>
						</td>

						<td class="table__cell table__cell--large">
							<div
								class="table__cell-content table__cell-content--vertical-center break-words"
							>
								<i
									v-if="track.isTrackExplicit"
									class="material-icons title-icon"
									>explicit</i
								>
								{{ formatTitle(track) }}
								<QualityBadge :quality="qualities[track.trackID]" />
							</div>
						</td>

						<router-link
							v-slot="{ navigate }"
							custom
							:to="{ name: 'Artist', params: { id: track.artistID } }"
						>
							<td
								role="link"
								class="table__cell table__cell--medium table__cell--center break-words"
								@click="navigate"
							>
								<span class="cursor-pointer hover:underline">
									{{ track.artistName }}
								</span>
							</td>
						</router-link>

						<router-link
							v-slot="{ navigate }"
							custom
							:to="{ name: 'Album', params: { id: track.albumID } }"
						>
							<td
								role="link"
								class="table__cell table__cell--medium table__cell--center break-words"
								@click="navigate"
							>
								<span class="cursor-pointer hover:underline">
									{{ track.albumTitle }}
								</span>
							</td>
						</router-link>

						<td class="table__cell table__cell--small table__cell--center">
							{{ convertDuration(track.trackDuration) }}
						</td>

						<td
							class="table__cell--center group cursor-pointer"
							:data-link="track.trackLink"
							aria-label="download"
							@click.stop="$emit('add-to-queue', $event)"
						>
							<i
								class="material-icons group-hover:text-primary transition-colors duration-150 ease-in-out"
								:title="t('globals.download_hint')"
							>
								get_app
							</i>
						</td>
					</tr>
				</tbody>
			</table>

			<div v-if="selectedTracks.length" class="selection-bar">
				<strong>
					{{ t("selection.count", { n: selectedTracks.length }) }}
				</strong>
				<button type="button" class="btn btn-flat" @click="selectedLinks = []">
					{{ t("selection.clear") }}
				</button>
				<button type="button" class="btn btn-primary" @click="downloadSelected">
					{{ t("selection.download") }}
				</button>
			</div>
		</template>
	</section>
</template>
