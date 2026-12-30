// The newest PH-Composer release, read by the extension's "Check for updates" in Help & Diagnostics.
// Written at build time from GitHub's latest release, so this address can be repointed without
// shipping a new extension. The extension reads `version` and `oldest_sketchup`, the oldest SketchUp the
// release loads in; its download and notes links are fixed in the extension. Releases up to 0.2.0a5 read
// `schema` and `version` alone, so `schema` stays 1.
import type { APIRoute } from "astro";
import { latestRelease } from "../lib/release";

export const GET: APIRoute = async () => {
  const { version, published, sketchup, listed } = await latestRelease();
  const body = { schema: 1, version, published, ...(listed ? { oldest_sketchup: sketchup[0] } : {}) };
  return new Response(JSON.stringify(body) + "\n", { headers: { "Content-Type": "application/json" } });
};
