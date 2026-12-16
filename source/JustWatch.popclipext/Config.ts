// #popclip
// name: JustWatch
// identifier: com.pilotmoon.popclip.extension.justwatch
// description: Search JustWatch to find where a movie or TV show is streaming.
// icon: justwatch.svg
// keywords: streaming movie film tv show watch
// popclipVersion: 4688
// app: { name: JustWatch, link: https://www.justwatch.com/ }

// JustWatch countries and their URL path segments, from
// https://apis.justwatch.com/content/locales/state
const COUNTRIES = [
  ["al", "Albania"],
  ["dz", "Algeria"],
  ["ad", "Andorra"],
  ["ao", "Angola"],
  ["ag", "Antigua and Barbuda"],
  ["ar", "Argentina"],
  ["au", "Australia"],
  ["at", "Austria"],
  ["az", "Azerbaijan"],
  ["bs", "Bahamas"],
  ["bh", "Bahrain"],
  ["bb", "Barbados"],
  ["by", "Belarus"],
  ["be", "Belgium"],
  ["bz", "Belize"],
  ["bm", "Bermuda"],
  ["bo", "Bolivia"],
  ["ba", "Bosnia and Herzegovina"],
  ["br", "Brazil"],
  ["bg", "Bulgaria"],
  ["bf", "Burkina Faso"],
  ["cm", "Cameroon"],
  ["ca", "Canada"],
  ["cv", "Cape Verde"],
  ["td", "Chad"],
  ["cl", "Chile"],
  ["co", "Colombia"],
  ["cr", "Costa Rica"],
  ["hr", "Croatia"],
  ["cu", "Cuba"],
  ["cy", "Cyprus"],
  ["cz", "Czech Republic"],
  ["cd", "DR Congo"],
  ["dk", "Denmark"],
  ["do", "Dominican Republic"],
  ["ec", "Ecuador"],
  ["eg", "Egypt"],
  ["sv", "El Salvador"],
  ["gq", "Equatorial Guinea"],
  ["ee", "Estonia"],
  ["fj", "Fiji"],
  ["fi", "Finland"],
  ["fr", "France"],
  ["gf", "French Guiana"],
  ["pf", "French Polynesia"],
  ["de", "Germany"],
  ["gh", "Ghana"],
  ["gi", "Gibraltar"],
  ["gr", "Greece"],
  ["gt", "Guatemala"],
  ["gg", "Guernsey"],
  ["gy", "Guyana"],
  ["hn", "Honduras"],
  ["hk", "Hong Kong"],
  ["hu", "Hungary"],
  ["is", "Iceland"],
  ["in", "India"],
  ["id", "Indonesia"],
  ["iq", "Iraq"],
  ["ie", "Ireland"],
  ["il", "Israel"],
  ["it", "Italy"],
  ["ci", "Ivory Coast"],
  ["jm", "Jamaica"],
  ["jp", "Japan"],
  ["jo", "Jordan"],
  ["ke", "Kenya"],
  ["xk", "Kosovo"],
  ["kw", "Kuwait"],
  ["lv", "Latvia"],
  ["lb", "Lebanon"],
  ["ly", "Libya"],
  ["li", "Liechtenstein"],
  ["lt", "Lithuania"],
  ["lu", "Luxembourg"],
  ["mk", "Macedonia"],
  ["mg", "Madagascar"],
  ["mw", "Malawi"],
  ["my", "Malaysia"],
  ["ml", "Mali"],
  ["mt", "Malta"],
  ["mu", "Mauritius"],
  ["mx", "Mexico"],
  ["md", "Moldova"],
  ["mc", "Monaco"],
  ["me", "Montenegro"],
  ["ma", "Morocco"],
  ["mz", "Mozambique"],
  ["nl", "Netherlands"],
  ["nz", "New Zealand"],
  ["ni", "Nicaragua"],
  ["ne", "Niger"],
  ["ng", "Nigeria"],
  ["no", "Norway"],
  ["om", "Oman"],
  ["pk", "Pakistan"],
  ["ps", "Palestine"],
  ["pa", "Panama"],
  ["pg", "Papua New Guinea"],
  ["py", "Paraguay"],
  ["pe", "Peru"],
  ["ph", "Philippines"],
  ["pl", "Poland"],
  ["pt", "Portugal"],
  ["qa", "Qatar"],
  ["ro", "Romania"],
  ["ru", "Russia"],
  ["lc", "Saint Lucia"],
  ["sm", "San Marino"],
  ["sa", "Saudi Arabia"],
  ["sn", "Senegal"],
  ["rs", "Serbia"],
  ["sc", "Seychelles"],
  ["sg", "Singapore"],
  ["sk", "Slovakia"],
  ["si", "Slovenia"],
  ["za", "South Africa"],
  ["kr", "South Korea"],
  ["es", "Spain"],
  ["se", "Sweden"],
  ["ch", "Switzerland"],
  ["tw", "Taiwan"],
  ["tz", "Tanzania"],
  ["th", "Thailand"],
  ["tt", "Trinidad and Tobago"],
  ["tn", "Tunisia"],
  ["tr", "Turkey"],
  ["tc", "Turks and Caicos Islands"],
  ["ug", "Uganda"],
  ["ua", "Ukraine"],
  ["ae", "United Arab Emirates"],
  ["uk", "United Kingdom"],
  ["us", "United States"],
  ["uy", "Uruguay"],
  ["va", "Vatican City"],
  ["ve", "Venezuela"],
  ["ye", "Yemen"],
  ["zm", "Zambia"],
  ["zw", "Zimbabwe"],
] as const;

const AUTOMATIC = "auto";
const FALLBACK = "us";

const options = [
  {
    identifier: "country",
    label: "Country",
    type: "multiple",
    values: [AUTOMATIC, ...COUNTRIES.map(([code]) => code)],
    valueLabels: ["Automatic", ...COUNTRIES.map(([, name]) => name)],
    defaultValue: AUTOMATIC,
    description:
      "Automatic uses your Mac's region, or the United States if JustWatch doesn't cover it.",
  },
] as const;

type JustWatchOptions = { country: string };

const supported = new Set<string>(COUNTRIES.map(([code]) => code));

// JustWatch uses ISO 3166 codes in its URLs, except "uk" for the United Kingdom.
function countryForRegion(region: string): string {
  const code = region.toLowerCase() === "gb" ? "uk" : region.toLowerCase();
  return supported.has(code) ? code : FALLBACK;
}

defineExtension<JustWatchOptions>({
  options,
  action: (input, options) => {
    const country =
      options.country === AUTOMATIC
        ? countryForRegion(util.localeInfo.regionCode)
        : options.country;
    const url = new URL(`https://www.justwatch.com/${country}/search`);
    url.searchParams.set("q", input.text.trim());
    popclip.openUrl(url);
  },
});
