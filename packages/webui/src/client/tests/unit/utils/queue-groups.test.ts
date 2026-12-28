import { groupQueue } from "../../../utils/queue-groups";

const item = (uuid: string, status?: string, failed = 0, errors = []) => ({
	uuid,
	status,
	failed,
	errors,
});

describe("groupQueue", () => {
	test("splits items by status and keeps their order", () => {
		const groups = groupQueue([
			item("a", "download finished"),
			item("b", "downloading"),
			item("c"),
			item("d", "converting"),
			item("e", "inQueue"),
		]);

		expect(groups.active.map((i) => i.uuid)).toEqual(["b", "d"]);
		expect(groups.waiting.map((i) => i.uuid)).toEqual(["c", "e"]);
		expect(groups.finished.map((i) => i.uuid)).toEqual(["a"]);
		expect(groups.attention).toEqual([]);
	});

	test("puts finished items with failures or errors aside", () => {
		const groups = groupQueue([
			item("a", "download finished", 2),
			item("b", "download finished", 0, [{ message: "No cover" }]),
			item("c", "downloading", 1),
		]);

		expect(groups.attention.map((i) => i.uuid)).toEqual(["a", "b"]);
		expect(groups.active.map((i) => i.uuid)).toEqual(["c"]);
	});
});
