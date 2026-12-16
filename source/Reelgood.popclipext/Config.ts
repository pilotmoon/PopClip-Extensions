// #popclip
// name: Reelgood
// identifier: com.pilotmoon.popclip.extension.reelgood
// description: Search Reelgood to find where a movie or TV show is streaming.
// icon: reelgood.svg
// keywords: streaming movie film tv show watch
// popclipVersion: 4688
// app: { name: Reelgood, link: https://reelgood.com/ }

const AUTOMATIC = "auto";

// Reelgood regions and their URL path prefixes. The US site has no prefix.
const REGIONS: Record<string, string> = {
  us: "",
  uk: "/uk",
  ca: "/ca",
  au: "/au",
  nz: "/nz",
};

const options = [
  {
    identifier: "region",
    label: "Region",
    type: "multiple",
    values: [AUTOMATIC, "us", "uk", "ca", "au", "nz"],
    valueLabels: [
      "Automatic",
      "United States",
      "United Kingdom",
      "Canada",
      "Australia",
      "New Zealand",
    ],
    defaultValue: AUTOMATIC,
    description:
      "Automatic uses your Mac's region, or the United States if Reelgood doesn't cover it.",
  },
] as const;

type ReelgoodOptions = InferOptions<typeof options>;

function regionForMac(): string {
  const code = util.localeInfo.regionCode.toLowerCase();
  const region = code === "gb" ? "uk" : code;
  return region in REGIONS ? region : "us";
}

defineExtension<ReelgoodOptions>({
  options,
  action: (input, options) => {
    const region =
      options.region === AUTOMATIC ? regionForMac() : options.region;
    const url = new URL(`https://reelgood.com${REGIONS[region] ?? ""}/search`);
    url.searchParams.set("q", input.text.trim());
    popclip.openUrl(url);
  },
});
