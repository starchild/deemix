import { pinia } from "@/stores";
import { useAppInfoStore } from "@/stores/appInfo";
import { postToServer } from "@/utils/api-utils";

export function sendAddToQueue(url: string, bitrate?: number) {
	if (!url) throw new Error("No URL given to sendAddToQueue function!");

	// Without a bitrate the server falls back to the "Preferred Bitrate" setting
	return postToServer("addToQueue", {
		url,
		bitrate: bitrate ?? useAppInfoStore(pinia).qualityOverride ?? undefined,
	});
}

export function aggregateDownloadLinks(releases: { link: string }[]): string {
	const links = releases.map((release) => release.link);

	return links.join(";");
}
