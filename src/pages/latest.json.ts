// The newest PH-Composer release, read by the extension's "Check for updates" in Help & Diagnostics.
// Written at build time from GitHub's latest release, so this address can be repointed without
// shipping a new extension. The extension reads only `version`; its download and notes links are
// fixed in the extension. A build stops rather than publish a missing or malformed version.
import type { APIRoute } from "astro";

const RELEASES = "https://api.github.com/repos/ph-composer/ph-composer-skp/releases/latest";
const TAG = /^v((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:(?:a|b|rc)[1-9]\d*)?)$/;

export const GET: APIRoute = async () => {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(RELEASES, { headers });
  if (!response.ok) throw new Error(`latest.json: ${RELEASES} answered ${response.status}`);
  const release = (await response.json()) as { tag_name?: string; published_at?: string };
  const match = TAG.exec(release.tag_name ?? "");
  if (!match) throw new Error(`latest.json: unexpected tag ${JSON.stringify(release.tag_name)}`);
  const body = { schema: 1, version: match[1], published: release.published_at ?? null };
  return new Response(JSON.stringify(body) + "\n", { headers: { "Content-Type": "application/json" } });
};
