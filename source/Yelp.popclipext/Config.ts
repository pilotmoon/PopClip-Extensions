// #popclip
// name: Yelp
// identifier: com.pilotmoon.popclip.extension.yelp
// description: Search Yelp for restaurants, shops and local businesses.
// icon: yelp.svg
// keywords: restaurant food business review local
// popclipVersion: 4688
// app: { name: Yelp, link: https://www.yelp.com/ }

const AUTOMATIC = "auto";

// Yelp country sites, keyed by lowercase ISO 3166 region code.
const SITES: Record<string, string> = {
  au: "www.yelp.com.au",
  ca: "www.yelp.ca",
  fr: "www.yelp.fr",
  de: "www.yelp.de",
  ie: "www.yelp.ie",
  it: "www.yelp.it",
  jp: "www.yelp.co.jp",
  nl: "www.yelp.nl",
  sg: "www.yelp.com.sg",
  es: "www.yelp.es",
  gb: "www.yelp.co.uk",
  us: "www.yelp.com",
};

const options = [
  {
    identifier: "country",
    label: "Country",
    type: "multiple",
    values: [
      AUTOMATIC,
      "au",
      "ca",
      "fr",
      "de",
      "ie",
      "it",
      "jp",
      "nl",
      "sg",
      "es",
      "gb",
      "us",
    ],
    valueLabels: [
      "Automatic",
      "Australia",
      "Canada",
      "France",
      "Germany",
      "Ireland",
      "Italy",
      "Japan",
      "Netherlands",
      "Singapore",
      "Spain",
      "United Kingdom",
      "United States",
    ],
    defaultValue: AUTOMATIC,
    description:
      "Automatic uses your Mac's region, or the United States if your country isn't listed.",
  },
] as const;

type YelpOptions = InferOptions<typeof options>;

defineExtension<YelpOptions>({
  options,
  action: (input, options) => {
    const country =
      options.country === AUTOMATIC
        ? util.localeInfo.regionCode.toLowerCase()
        : options.country;
    // No location is sent, so Yelp chooses where to search.
    const url = new URL(`https://${SITES[country] ?? SITES.us}/search`);
    url.searchParams.set("find_desc", input.text.trim());
    popclip.openUrl(url);
  },
});
