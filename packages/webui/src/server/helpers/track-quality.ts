export type BelowFlac = "320" | "128";

interface TrackFilesizes {
	FILESIZE_FLAC?: string | number;
	FILESIZE_MP3_320?: string | number;
	FILESIZE_MP3_128?: string | number;
}

/**
 * Best quality of a track that isn't available in FLAC.
 * Returns null when FLAC is available, or when Deezer didn't say.
 */
export function getQualityBelowFlac(
	track: TrackFilesizes | null | undefined
): BelowFlac | null {
	if (track?.FILESIZE_FLAC === undefined || Number(track.FILESIZE_FLAC) > 0)
		return null;
	if (Number(track.FILESIZE_MP3_320) > 0) return "320";
	if (Number(track.FILESIZE_MP3_128) > 0) return "128";

	return null;
}
