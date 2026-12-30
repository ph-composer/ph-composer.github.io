// The newest PH-Composer release and the SketchUp versions it supports, read from GitHub at build time. The versions
// come from the extension's own list at the release's tag, never from this site, so the two cannot disagree when they
// change on different days. A published release's tag cannot move, so neither can its list.
//
// A build stops rather than publish a release or a list it cannot read: the site that is up stays up, and
// Check for updates never loses the version it depends on without anyone noticing.
const REPOSITORY = "ph-composer/ph-composer-skp";
const RELEASE = `https://api.github.com/repos/${REPOSITORY}/releases/latest`;
const TAG = /^v((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:(?:a|b|rc)[1-9]\d*)?)$/;
const LIST = "src/ph_composer/supported_sketchup.json";
// The last release made before the list existed. It was tested on SketchUp 2026 and loads in older versions.
const BEFORE_THE_LIST = "0.2.0a5";

export interface Release {
  version: string;
  published: string | null;
  /** The supported SketchUp versions by year, oldest first. */
  sketchup: number[];
  /** Whether the release has the list, and so refuses to load in a SketchUp older than its first year. */
  listed: boolean;
}

async function read(url: string, headers: Record<string, string> = {}): Promise<Response> {
  const response = await fetch(url, { headers });
  if (!response.ok && response.status !== 404) throw new Error(`release: ${url} answered ${response.status}`);
  return response;
}

function years(text: string, url: string): number[] {
  const list: unknown = (JSON.parse(text) as { sketchup?: unknown } | null)?.sketchup;
  const valid =
    Array.isArray(list) &&
    list.length > 0 &&
    list.every((year, at) => Number.isInteger(year) && year >= 2026 && year < 2100 && (at === 0 || year > list[at - 1]));
  if (!valid) throw new Error(`release: ${url} holds no list of SketchUp versions: ${text}`);
  return list as number[];
}

async function load(): Promise<Release> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await read(RELEASE, headers);
  if (!response.ok) throw new Error(`release: ${RELEASE} answered ${response.status}`);
  const release = (await response.json()) as { tag_name?: string; published_at?: string };
  const version = TAG.exec(release.tag_name ?? "")?.[1];
  if (!version) throw new Error(`release: unexpected tag ${JSON.stringify(release.tag_name)}`);
  const published = release.published_at ?? null;

  if (version === BEFORE_THE_LIST) return { version, published, sketchup: [2026], listed: false };

  const url = `https://raw.githubusercontent.com/${REPOSITORY}/v${version}/${LIST}`;
  const list = await read(url);
  if (!list.ok) throw new Error(`release: ${version} has no ${LIST}`);
  return { version, published, sketchup: years(await list.text(), url), listed: true };
}

let loaded: Promise<Release> | undefined;

/** The newest release, read once for each build. */
export function latestRelease(): Promise<Release> {
  loaded ??= load();
  return loaded;
}

/** 2026, or 2026 and 2027, or 2026, 2027 and 2028. */
export function yearsText(list: number[]): string {
  const [last, ...earlier] = [...list].reverse();
  return earlier.length ? `${earlier.reverse().join(", ")} and ${last}` : `${last}`;
}
