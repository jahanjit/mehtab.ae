import pistachios from "../assets/pistachios-akbari.jpg";
import ajwa from "../assets/ajwa-date.jpg";
import almonds from "../assets/almonds-mamra.jpg";
import cardamom from "../assets/cardamom.jpg";
import cashews from "../assets/cashews.jpg";
import pepper from "../assets/pepper.jpg";
import cumin from "../assets/cumin.jpg";
import pulses from "../assets/pulses.jpg";
import seeds from "../assets/seeds.jpg";
import gums from "../assets/gums.jpg";
import figs from "../assets/figs-dried.jpg";
import fandoghi from "../assets/pistachios-fandoghi.jpg";
import fennel from "../assets/fennel-seeds.jpg";
import aniseed from "../assets/aniseed.jpg";
import cloves from "../assets/cloves.jpg";
import prunes from "../assets/prunes.jpg";
import raisins from "../assets/raisins.jpg";
import apricots from "../assets/apricots.jpg";
import cinnamon from "../assets/cinnamon.jpg";
import coconut from "../assets/desiccated-coconut.jpg";
import heroSaffron from "../assets/saffron-sargol.jpg";

export type Product = {
  n: string;
  slug: string;
  name: string;
  cat: string;
  meta: string;
  origin: string;
  img: string;
  /** one-line editorial note */
  note: string;
  /** short key facts */
  highlights: { label: string; value: string }[];
  /** harvest intensity per month, 0–100, Jan → Dec */
  harvest: number[];
  /** qualitative profile bars */
  profile: { label: string; value: number }[];
  /** origin marker, decimal degrees */
  coords: { lat: number; lon: number };
  farming: string;
};

const M = (...v: number[]) => v;

export const products: Product[] = [
  {
    n: "008", slug: "saffron", name: "Saffron", cat: "Saffron",
    meta: "All-Red Threads / Premium Quality", origin: "Khorasan, Persia", img: heroSaffron,
    note: "All-red sargol threads, picked at dawn and dried the same morning.",
    highlights: [
      { label: "Grade", value: "Sargol / All-Red" },
      { label: "Harvest", value: "Late October – November" },
      { label: "Yield", value: "150,000 flowers / kg" },
      { label: "Cure", value: "Shade-dried, 24 hrs" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 0, 0, 10, 85, 100, 20),
    profile: [
      { label: "Colour (crocin)", value: 96 },
      { label: "Aroma (safranal)", value: 90 },
      { label: "Thread length", value: 82 },
    ],
    coords: { lat: 34.3, lon: 58.8 },
    farming: "Smallholder plots on the Khorasan plateau, harvested by hand before sunrise while the flowers are still closed.",
  },
  {
    n: "042", slug: "inshell-pistachio", name: "Inshell Pistachio", cat: "Nuts",
    meta: "Wild Harvested / Hand Opened", origin: "Kerman, Persia", img: pistachios,
    note: "Naturally split shells, roasted lightly to hold the green of the kernel.",
    highlights: [
      { label: "Variety", value: "Hand-opened" },
      { label: "Calibre", value: "Changes per season" },
      { label: "Harvest", value: "September" },
      { label: "Split rate", value: "100% natural" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 15, 70, 100, 40, 0, 0),
    profile: [
      { label: "Kernel size", value: 94 },
      { label: "Green intensity", value: 80 },
      { label: "Oil content", value: 72 },
    ],
    coords: { lat: 30.3, lon: 57.1 },
    farming: "Desert orchards irrigated by qanat, tree-shaken onto cloth and hulled within hours of picking.",
  },
  {
    n: "045", slug: "pistachio-kernel", name: "Pistachio Kernel", cat: "Nuts",
    meta: "Premium Kernel / Highest Quality", origin: "Persia", img: fandoghi,
    note: "Whole kernels, hand-sorted for colour uniformity.",
    highlights: [
      { label: "Form", value: "Whole kernel" },
      { label: "Sorting", value: "Hand + optical" },
      { label: "Harvest", value: "September" },
      { label: "Moisture", value: "< 5%" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 10, 65, 100, 45, 0, 0),
    profile: [
      { label: "Colour uniformity", value: 92 },
      { label: "Whole kernel ratio", value: 88 },
      { label: "Oil content", value: 74 },
    ],
    coords: { lat: 32.4, lon: 53.7 },
    farming: "Central Persian groves; kernels are peeled from naturally closed shells and graded on vibrating linen tables.",
  },
  {
    n: "117", slug: "almond", name: "Almond", cat: "Nuts",
    meta: "Wild Harvested / Cold Pressed", origin: "Kashmir Valley", img: almonds,
    note: "Mamra type — dense, sweet, high in natural oil.",
    highlights: [
      { label: "Type", value: "Mamra" },
      { label: "Harvest", value: "August – September" },
      { label: "Count", value: "150–160 / 100g" },
      { label: "Drying", value: "Sun, 7 days" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 5, 80, 100, 25, 0, 0),
    profile: [
      { label: "Oil content", value: 90 },
      { label: "Sweetness", value: 78 },
      { label: "Kernel density", value: 86 },
    ],
    coords: { lat: 34.1, lon: 74.8 },
    farming: "Valley orchards at 1,600 m, hand-beaten with poles and dried on flat stone roofs.",
  },
  {
    n: "134", slug: "cashew", name: "Cashew", cat: "Nuts",
    meta: "Whole Kernel / Premium Quality", origin: "Konkan Coast", img: cashews,
    note: "Steam-shelled W-grade kernels, never bleached.",
    highlights: [
      { label: "Grade", value: "Whole, first grade" },
      { label: "Harvest", value: "March – May" },
      { label: "Shelling", value: "Steam, hand-peeled" },
      { label: "Moisture", value: "< 4%" },
    ],
    harvest: M(0, 10, 70, 100, 85, 15, 0, 0, 0, 0, 0, 0),
    profile: [
      { label: "Whole kernel ratio", value: 95 },
      { label: "Ivory colour", value: 88 },
      { label: "Crunch", value: 82 },
    ],
    coords: { lat: 16.0, lon: 73.5 },
    farming: "Coastal smallholdings between the Ghats and the sea; nuts sun-dried on the yard before steam shelling.",
  },
  {
    n: "203", slug: "cardamom", name: "Cardamom", cat: "Spices",
    meta: "Mountain Grown / Sun-Cured", origin: "Western Ghats", img: cardamom,
    note: "Bold green pods, cured slowly to keep the volatile oil in.",
    highlights: [
      { label: "Grade", value: "8mm bold green" },
      { label: "Harvest", value: "October – January" },
      { label: "Altitude", value: "900–1,400 m" },
      { label: "Volatile oil", value: "7–8%" },
    ],
    harvest: M(60, 10, 0, 0, 0, 0, 0, 0, 20, 90, 100, 80),
    profile: [
      { label: "Volatile oil", value: 92 },
      { label: "Pod size", value: 85 },
      { label: "Green colour", value: 90 },
    ],
    coords: { lat: 9.6, lon: 77.1 },
    farming: "Shade-grown under rainforest canopy; pods clipped by hand over several passes as they ripen.",
  },
  {
    n: "211", slug: "black-pepper", name: "Black Pepper", cat: "Spices",
    meta: "Aromatic & Flavorful / Highest Grades", origin: "Malabar Coast", img: pepper,
    note: "Vine-ripened berries, sun-blackened on woven mats.",
    highlights: [
      { label: "Grade", value: "Garbled, 550 g/l" },
      { label: "Harvest", value: "December – March" },
      { label: "Piperine", value: "4.5%" },
      { label: "Drying", value: "Sun, 5–7 days" },
    ],
    harvest: M(90, 100, 70, 0, 0, 0, 0, 0, 0, 0, 20, 60),
    profile: [
      { label: "Piperine heat", value: 88 },
      { label: "Aroma", value: 91 },
      { label: "Bulk density", value: 84 },
    ],
    coords: { lat: 11.3, lon: 75.8 },
    farming: "Pepper vines trained on living trees in mixed spice gardens, picked spike by spike.",
  },
  {
    n: "228", slug: "cumin-seeds", name: "Cumin Seeds", cat: "Spices",
    meta: "Sun-Dried / Hand-Winnowed", origin: "Gujarat, India", img: cumin,
    note: "Singapore-quality seed, winnowed clean of stalk and dust.",
    highlights: [
      { label: "Purity", value: "99% machine clean" },
      { label: "Harvest", value: "February – March" },
      { label: "Volatile oil", value: "2.5%" },
      { label: "Moisture", value: "< 8%" },
    ],
    harvest: M(10, 90, 100, 40, 0, 0, 0, 0, 0, 0, 0, 0),
    profile: [
      { label: "Aroma", value: 90 },
      { label: "Seed uniformity", value: 84 },
      { label: "Purity", value: 96 },
    ],
    coords: { lat: 23.0, lon: 72.0 },
    farming: "Short winter crop on dry alluvial soil; cut at dawn, threshed and winnowed in open wind.",
  },
  {
    n: "230", slug: "fennel-seeds", name: "Fennel Seeds", cat: "Spices",
    meta: "Sweet & Aromatic / Sun-Cured", origin: "Gujarat, India", img: fennel,
    note: "Long green seed with a clean anethole sweetness.",
    highlights: [
      { label: "Grade", value: "Bold green" },
      { label: "Harvest", value: "February – April" },
      { label: "Volatile oil", value: "1.8%" },
      { label: "Moisture", value: "< 9%" },
    ],
    harvest: M(0, 70, 100, 60, 0, 0, 0, 0, 0, 0, 0, 0),
    profile: [
      { label: "Sweetness", value: 88 },
      { label: "Green colour", value: 86 },
      { label: "Seed length", value: 80 },
    ],
    coords: { lat: 22.3, lon: 71.7 },
    farming: "Irrigated winter fields; umbels cut selectively so seed reaches full green maturity.",
  },
  {
    n: "232", slug: "aniseed", name: "Aniseed", cat: "Spices",
    meta: "Whole Seed / Naturally Sweet", origin: "Mediterranean", img: aniseed,
    note: "Whole seed, naturally sweet, no polishing.",
    highlights: [
      { label: "Form", value: "Whole seed" },
      { label: "Harvest", value: "August – September" },
      { label: "Volatile oil", value: "2–3%" },
      { label: "Purity", value: "99%" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 20, 95, 100, 30, 0, 0),
    profile: [
      { label: "Sweetness", value: 92 },
      { label: "Aroma", value: 87 },
      { label: "Purity", value: 94 },
    ],
    coords: { lat: 37.9, lon: 32.5 },
    farming: "Dryland Mediterranean plots, harvested when the umbels turn straw and dried in the shade.",
  },
  {
    n: "234", slug: "cloves", name: "Cloves", cat: "Spices",
    meta: "Hand-Picked Buds / Oil-Rich", origin: "Zanzibar", img: cloves,
    note: "Unopened buds, picked pink and dried to deep russet.",
    highlights: [
      { label: "Grade", value: "Hand-picked, headless < 3%" },
      { label: "Harvest", value: "July – September" },
      { label: "Eugenol", value: "16–18%" },
      { label: "Drying", value: "Sun, 4–5 days" },
    ],
    harvest: M(0, 0, 0, 0, 0, 20, 85, 100, 70, 0, 0, 0),
    profile: [
      { label: "Oil content", value: 94 },
      { label: "Bud size", value: 82 },
      { label: "Aroma", value: 93 },
    ],
    coords: { lat: -6.2, lon: 39.3 },
    farming: "Island plantations where pickers climb the trees to take each bud before it flowers.",
  },
  {
    n: "302", slug: "heirloom-pulses", name: "Heirloom Pulses", cat: "Pulses",
    meta: "Dryland Cultivation / Single-Estate", origin: "Anatolia", img: pulses,
    note: "Landrace varieties grown without irrigation.",
    highlights: [
      { label: "Type", value: "Landrace, single-estate" },
      { label: "Harvest", value: "July – August" },
      { label: "Water", value: "Rain-fed only" },
      { label: "Sorting", value: "Gravity + hand" },
    ],
    harvest: M(0, 0, 0, 0, 0, 30, 100, 90, 10, 0, 0, 0),
    profile: [
      { label: "Size uniformity", value: 84 },
      { label: "Cook integrity", value: 90 },
      { label: "Purity", value: 93 },
    ],
    coords: { lat: 38.7, lon: 34.8 },
    farming: "High plateau dryland farming on a two-year rotation; threshed and gravity-sorted on the estate.",
  },
  {
    n: "318", slug: "sesame-seeds", name: "Sesame Seeds", cat: "Seeds",
    meta: "Cold-Cleaned / Untreated", origin: "Humera, Ethiopia", img: seeds,
    note: "Humera-type white seed, cleaned without heat or chemicals.",
    highlights: [
      { label: "Type", value: "Humera white" },
      { label: "Harvest", value: "November – December" },
      { label: "Oil content", value: "50–52%" },
      { label: "Purity", value: "99.95%" },
    ],
    harvest: M(20, 0, 0, 0, 0, 0, 0, 0, 0, 30, 100, 85),
    profile: [
      { label: "Oil content", value: 93 },
      { label: "Whiteness", value: 89 },
      { label: "Purity", value: 97 },
    ],
    coords: { lat: 14.3, lon: 36.6 },
    farming: "Lowland rain-fed fields; stalks stacked in the field to cure before the seed is shaken out.",
  },
  {
    n: "404", slug: "frankincense-herbs", name: "Frankincense & Herbs", cat: "Gums & Herbs",
    meta: "Wild-Tapped / Resin Grade A", origin: "Dhofar, Oman", img: gums,
    note: "Hojari resin, wild-tapped from trees on the monsoon escarpment.",
    highlights: [
      { label: "Grade", value: "Hojari, Grade A" },
      { label: "Tapping", value: "April – August" },
      { label: "Cure", value: "Cave-dried, 12 weeks" },
      { label: "Source", value: "Wild stands" },
    ],
    harvest: M(0, 0, 0, 40, 80, 100, 90, 60, 0, 0, 0, 0),
    profile: [
      { label: "Translucency", value: 91 },
      { label: "Aroma", value: 95 },
      { label: "Tear size", value: 80 },
    ],
    coords: { lat: 17.2, lon: 54.1 },
    farming: "Boswellia stands tapped in shallow cuts by the same families each season, resting the trees between years.",
  },
  {
    n: "501", slug: "medjool-date", name: "Medjool Date", cat: "Dried Fruits",
    meta: "Jumbo / Tree-Ripened", origin: "Jordan Valley", img: ajwa,
    note: "Jumbo fruit left on the palm to the full amber stage.",
    highlights: [
      { label: "Grade", value: "Jumbo" },
      { label: "Harvest", value: "September – October" },
      { label: "Count", value: "35–40 / kg" },
      { label: "Moisture", value: "22–24%" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 0, 20, 100, 85, 10, 0),
    profile: [
      { label: "Fruit size", value: 95 },
      { label: "Caramel depth", value: 90 },
      { label: "Softness", value: 87 },
    ],
    coords: { lat: 31.9, lon: 35.5 },
    farming: "Below-sea-level palm groves; each bunch bagged on the tree and cut in three ripeness passes.",
  },
  {
    n: "527", slug: "dried-figs", name: "Dried Figs", cat: "Dried Fruits",
    meta: "Luscious Goodness / High Fiber", origin: "Aydın, Türkiye", img: figs,
    note: "Sun-dried Lerida figs, pressed flat by hand.",
    highlights: [
      { label: "Grade", value: "Lerida No. 2" },
      { label: "Harvest", value: "August – September" },
      { label: "Moisture", value: "22–24%" },
      { label: "Drying", value: "Sun, on trays" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 10, 90, 100, 25, 0, 0),
    profile: [
      { label: "Sweetness", value: 89 },
      { label: "Fibre", value: 92 },
      { label: "Fruit size", value: 83 },
    ],
    coords: { lat: 37.8, lon: 27.8 },
    farming: "Fruit is allowed to fall naturally, collected daily and dried on raised trays in the orchard.",
  },
  {
    n: "533", slug: "prunes", name: "Prunes", cat: "Dried Fruits",
    meta: "Sun-Dried / Naturally Sweet", origin: "Valley Orchards", img: prunes,
    note: "d'Agen plums dried whole, pitted after curing.",
    highlights: [
      { label: "Type", value: "d'Agen" },
      { label: "Harvest", value: "August – September" },
      { label: "Count", value: "60–70 / kg" },
      { label: "Moisture", value: "23%" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 15, 95, 100, 20, 0, 0),
    profile: [
      { label: "Sweetness", value: 86 },
      { label: "Moisture balance", value: 90 },
      { label: "Fruit size", value: 82 },
    ],
    coords: { lat: 44.2, lon: 0.6 },
    farming: "Orchards picked at full sugar, then dried slowly so the fruit stays supple rather than leathery.",
  },
  {
    n: "541", slug: "raisins", name: "Raisins", cat: "Dried Fruits",
    meta: "Golden & Black / Seedless", origin: "Vine Country", img: raisins,
    note: "Seedless bunches, shade-dried for the golden lots.",
    highlights: [
      { label: "Types", value: "Golden & black" },
      { label: "Harvest", value: "August – October" },
      { label: "Seedless", value: "100%" },
      { label: "Drying", value: "Shade / sun" },
    ],
    harvest: M(0, 0, 0, 0, 0, 0, 0, 60, 100, 70, 0, 0),
    profile: [
      { label: "Sweetness", value: 88 },
      { label: "Plumpness", value: 85 },
      { label: "Colour clarity", value: 87 },
    ],
    coords: { lat: 38.4, lon: 27.1 },
    farming: "Hand-cut bunches laid on drying terraces; golden lots are shade-dried to hold their colour.",
  },
  {
    n: "548", slug: "dried-apricots", name: "Dried Apricots", cat: "Dried Fruits",
    meta: "Tree-Ripened / Unsulphured", origin: "Malatya Highlands", img: apricots,
    note: "Unsulphured fruit — deep amber rather than orange.",
    highlights: [
      { label: "Treatment", value: "Unsulphured" },
      { label: "Harvest", value: "July – August" },
      { label: "Count", value: "80–100 / kg" },
      { label: "Moisture", value: "20–22%" },
    ],
    harvest: M(0, 0, 0, 0, 0, 10, 100, 90, 0, 0, 0, 0),
    profile: [
      { label: "Sweetness", value: 84 },
      { label: "Fruit size", value: 86 },
      { label: "Natural colour", value: 93 },
    ],
    coords: { lat: 38.4, lon: 38.3 },
    farming: "Highland orchards; fruit is halved by hand and dried on stone terraces without sulphur.",
  },
  {
    n: "236", slug: "cinnamon", name: "Cinnamon", cat: "Spices",
    meta: "Whole Quills / Hand-Rolled Bark", origin: "Island Groves", img: cinnamon,
    note: "True cinnamon quills, rolled by hand while the bark is damp.",
    highlights: [
      { label: "Form", value: "Whole quills" },
      { label: "Harvest", value: "May – July" },
      { label: "Quill length", value: "10–15 cm" },
      { label: "Volatile oil", value: "1.5%" },
    ],
    harvest: M(0, 0, 0, 20, 90, 100, 80, 0, 0, 0, 0, 0),
    profile: [
      { label: "Aroma", value: 90 },
      { label: "Bark thinness", value: 88 },
      { label: "Sweet heat", value: 79 },
    ],
    coords: { lat: 6.9, lon: 80.0 },
    farming: "Coppiced shoots peeled the same day they are cut, then rolled and dried in the shade.",
  },
  {
    n: "612", slug: "desiccated-coconut", name: "Desiccated Coconut", cat: "Dried Fruits",
    meta: "Finely Shredded / Pure White", origin: "Coastal Groves", img: coconut,
    note: "Pure white shred from mature nuts, nothing added.",
    highlights: [
      { label: "Cut", value: "Fine shred" },
      { label: "Harvest", value: "Year-round" },
      { label: "Fat", value: "62–65%" },
      { label: "Moisture", value: "< 3%" },
    ],
    harvest: M(70, 70, 80, 80, 85, 85, 80, 80, 85, 90, 80, 75),
    profile: [
      { label: "Whiteness", value: 94 },
      { label: "Fat content", value: 88 },
      { label: "Shred uniformity", value: 86 },
    ],
    coords: { lat: 7.9, lon: 79.9 },
    farming: "Mature nuts de-husked, pared and shredded within a day of splitting, then hot-air dried.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const categories = ["All", "Nuts", "Dried Fruits", "Spices", "Saffron", "Pulses", "Seeds", "Gums & Herbs"];
