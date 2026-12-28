import { getQualityBelowFlac } from "./track-quality.js";

describe("getQualityBelowFlac", () => {
	it("returns null when FLAC is available", () => {
		expect(
			getQualityBelowFlac({ FILESIZE_FLAC: "31000000", FILESIZE_MP3_320: "1" })
		).toBeNull();
	});

	it("returns the best MP3 quality when FLAC is missing", () => {
		expect(
			getQualityBelowFlac({
				FILESIZE_FLAC: "0",
				FILESIZE_MP3_320: "9000000",
				FILESIZE_MP3_128: "4000000",
			})
		).toBe("320");
		expect(
			getQualityBelowFlac({
				FILESIZE_FLAC: 0,
				FILESIZE_MP3_320: 0,
				FILESIZE_MP3_128: 4000000,
			})
		).toBe("128");
	});

	it("doesn't guess when the information is missing", () => {
		expect(getQualityBelowFlac({})).toBeNull();
		expect(getQualityBelowFlac(undefined)).toBeNull();
		expect(getQualityBelowFlac({ FILESIZE_FLAC: 0 })).toBeNull();
	});
});
