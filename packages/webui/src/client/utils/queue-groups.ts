export interface QueueEntry {
	uuid: string;
	status?: string;
	failed: number;
	errors?: unknown[];
}

export interface QueueGroups<T extends QueueEntry> {
	active: T[];
	attention: T[];
	waiting: T[];
	finished: T[];
}

/**
 * Splits the download queue by what the user can do about each item
 */
export function groupQueue<T extends QueueEntry>(items: T[]): QueueGroups<T> {
	const groups: QueueGroups<T> = {
		active: [],
		attention: [],
		waiting: [],
		finished: [],
	};

	for (const item of items) {
		if (item.status === "downloading" || item.status === "converting") {
			groups.active.push(item);
		} else if (item.status === "download finished") {
			const hasProblems = item.failed > 0 || (item.errors?.length ?? 0) > 0;
			groups[hasProblems ? "attention" : "finished"].push(item);
		} else {
			groups.waiting.push(item);
		}
	}

	return groups;
}
