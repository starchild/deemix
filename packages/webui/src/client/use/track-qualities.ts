import { pinia } from "@/stores";
import { useLoginStore } from "@/stores/login";
import { fetchData } from "@/utils/api-utils";
import { reactive, watch } from "vue";

const CHUNK_SIZE = 100;

// Shared, so that a track is only looked up once
const qualities = reactive<Record<string, string>>({});
const requested = new Set<string>();

/**
 * Looks up which tracks aren't available in FLAC.
 * `getIds` is watched, so lists that load more tracks are handled. Only works
 * for accounts that can stream FLAC, Deezer doesn't tell the others.
 */
export function useTrackQualities(getIds: () => (string | number)[]) {
	const loginStore = useLoginStore(pinia);

	watch(
		() => (loginStore.user?.can_stream_lossless ? getIds() : []),
		(ids) => {
			const missing = ids
				.map(String)
				.filter((id) => /^\d+$/.test(id) && !requested.has(id));

			for (let i = 0; i < missing.length; i += CHUNK_SIZE) {
				const chunk = missing.slice(i, i + CHUNK_SIZE);
				chunk.forEach((id) => requested.add(id));

				fetchData("trackQualities", { ids: chunk.join(",") })
					.then((data) => Object.assign(qualities, data))
					.catch(() => chunk.forEach((id) => requested.delete(id)));
			}
		},
		{ immediate: true }
	);

	return qualities;
}
