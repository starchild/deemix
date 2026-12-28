import { getToastOffset, parseLayout } from "../../../use/layout";

describe("layout", () => {
	test("falls back to the default layout", () => {
		expect(parseLayout("covers")).toBe("covers");
		expect(parseLayout("nope")).toBe("full");
		expect(parseLayout(null)).toBe("full");
	});

	test("only makes room for the sidebar when there is one", () => {
		expect(getToastOffset("original", false).x).toBe("14rem");
		expect(getToastOffset("classic", true).x).toBe("3rem");
		expect(getToastOffset("full", false).x).toBe("1rem");
	});
});
