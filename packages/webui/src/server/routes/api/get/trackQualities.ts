import { sessionDZ } from "@/deemixApp.js";
import { logger } from "@/helpers/logger.js";
import {
	getQualityBelowFlac,
	type BelowFlac,
} from "@/helpers/track-quality.js";
import { type ApiHandler } from "@/types.js";
import { Deezer } from "deezer-sdk";

const path: ApiHandler["path"] = "/trackQualities";

const MAX_TRACKS = 100;

/**
 * Lists the tracks that aren't available in FLAC, with their best quality.
 * Deezer reports every track as missing to accounts that can't stream FLAC, so
 * those get an empty list.
 */
const handler: ApiHandler["handler"] = async (req, res) => {
	if (!sessionDZ[req.session.id]) sessionDZ[req.session.id] = new Deezer();
	const dz = sessionDZ[req.session.id];

	const ids = String(req.query.ids ?? "")
		.split(",")
		.filter((id) => /^\d+$/.test(id))
		.slice(0, MAX_TRACKS);
	const qualities: Record<string, BelowFlac> = {};

	if (ids.length > 0 && dz.currentUser?.can_stream_lossless) {
		try {
			const tracks = await dz.gw.get_tracks(ids);
			tracks.forEach((track: any) => {
				const quality = getQualityBelowFlac(track);
				if (quality) qualities[String(track.SNG_ID)] = quality;
			});
		} catch (e) {
			// Only decorates the lists, so they should keep working without it
			logger.error(e);
		}
	}

	res.send(qualities);
};

const apiHandler: ApiHandler = { path, handler };

export default apiHandler;
