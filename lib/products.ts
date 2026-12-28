import { LAB_REPORT_EVERY_BATCH, LEAD_TIME_DAYS, MOQ_KG } from "./site";

type Row = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  image: string;
  imageAlt: string;
  tags: string[];
  basics: Row[];
  // From the supplier's COA. Numbers only, units are added on the page.
  // Anything left as "" is hidden.
  lab: { moisture: string; ash: string; microbial: string; shelfLifeMonths: string; originState: string };
  nutrition: { protein: string; fibre: string; iron: string; calcium: string; vitaminC: string; moisture: string };
  // PDFs placed in /public, e.g. "/docs/moringa-powder-spec.pdf".
  specSheetPdf: string;
  sampleCoaPdf: string;
};

const blankLab = { moisture: "", ash: "", microbial: "", shelfLifeMonths: "", originState: "" };
const blankNutrition = { protein: "", fibre: "", iron: "", calcium: "", vitaminC: "", moisture: "" };

const labLine = LAB_REPORT_EVERY_BATCH ? " Lab report available with each batch." : "";

export const powder: Product = {
  slug: "moringa-powder",
  name: "Moringa Leaf Powder",
  tagline: "Fine dark green powder, 80-100 mesh.",
  overview: `Moringa Oleifera leaf powder made from dried moringa leaves, sourced from our verified manufacturing partner. Supplied in bulk for food, beverage and nutrition products.${labLine}`,
  image: "/images/moringa-powder.jpg",
  imageAlt: "Moringa leaf powder in a bowl",
  tags: ["80-100 Mesh", "Dark Green"],
  basics: [
    { label: "Botanical name", value: "Moringa Oleifera" },
    { label: "Part used", value: "Leaves" },
    { label: "Mesh size", value: "80-100 mesh" },
    { label: "Colour", value: "Dark green" },
  ],
  lab: { ...blankLab },
  nutrition: { ...blankNutrition },
  specSheetPdf: "",
  sampleCoaPdf: "",
};

export const driedLeaves: Product = {
  slug: "moringa-dried-leaves",
  name: "Moringa Dried Leaves",
  tagline: "Whole dried moringa leaves.",
  overview: `Whole dried Moringa Oleifera leaves, sourced from our verified manufacturing partner. Supplied in bulk for food, beverage and nutrition products.${labLine}`,
  image: "/images/Moringa%20Dried%20Leaves.jpg",
  imageAlt: "Dried moringa leaves in a bowl",
  tags: ["Whole Leaf"],
  basics: [
    { label: "Botanical name", value: "Moringa Oleifera" },
    { label: "Part used", value: "Leaves" },
    { label: "Form", value: "Whole leaf" },
    { label: "Colour", value: "Natural green" },
  ],
  lab: { ...blankLab },
  nutrition: { ...blankNutrition },
  specSheetPdf: "",
  sampleCoaPdf: "",
};

export const teaCut: Product = {
  slug: "moringa-tea-cut",
  name: "Moringa Tea Cut",
  tagline: "Cut moringa leaves for teas and herbal blends.",
  overview: `Cut Moringa Oleifera leaves made from dried moringa leaves, sourced from our verified manufacturing partner. Supplied in bulk for teas and herbal blends.${labLine}`,
  image: "/images/Moringa%20Tea%20Cut.jpg",
  imageAlt: "Moringa tea cut with a cup of tea",
  tags: ["Tea Cut"],
  basics: [
    { label: "Botanical name", value: "Moringa Oleifera" },
    { label: "Part used", value: "Leaves" },
    { label: "Cut size", value: "Tea cut (2-4 mm)" },
    { label: "Colour", value: "Natural green" },
  ],
  lab: { ...blankLab },
  nutrition: { ...blankNutrition },
  specSheetPdf: "",
  sampleCoaPdf: "",
};

export const products = [powder, driedLeaves, teaCut];

const withUnit = (value: string, unit: string) => (value ? `${value} ${unit}` : "");
const filled = (rows: Row[]) => rows.filter((r) => r.value);

export const specRows = (p: Product) =>
  filled([
    ...p.basics,
    { label: "Moisture", value: withUnit(p.lab.moisture, "%") },
    { label: "Ash", value: withUnit(p.lab.ash, "%") },
    { label: "Microbial limits", value: p.lab.microbial },
    { label: "Pesticide and heavy-metal report", value: "On request" },
    { label: "Shelf life", value: withUnit(p.lab.shelfLifeMonths, "months") },
    { label: "Origin", value: p.lab.originState },
    { label: "Packing", value: "25 kg bag" },
    { label: "MOQ", value: withUnit(MOQ_KG, "kg") },
    { label: "Lead time", value: withUnit(LEAD_TIME_DAYS, "days") },
    { label: "Incoterms", value: "FOB or CIF" },
  ]);

export const nutritionRows = (p: Product) =>
  filled([
    { label: "Protein", value: withUnit(p.nutrition.protein, "g") },
    { label: "Dietary fibre", value: withUnit(p.nutrition.fibre, "g") },
    { label: "Iron", value: withUnit(p.nutrition.iron, "mg") },
    { label: "Calcium", value: withUnit(p.nutrition.calcium, "mg") },
    { label: "Vitamin C", value: withUnit(p.nutrition.vitaminC, "mg") },
    { label: "Moisture", value: withUnit(p.nutrition.moisture, "%") },
  ]);

export const packaging = [
  { title: "Standard Bulk Packing", desc: "25 kg food-grade bag." },
  { title: "Large Packing", desc: "50 kg multi-layer paper bag." },
  { title: "Private Label and Custom Sizes", desc: "On request, subject to supplier capability." },
  { title: "Cartons and Pallets", desc: "As per buyer requirement." },
];
