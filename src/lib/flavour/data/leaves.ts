import type { PlantPartEntry } from "../types";
import { effect, na, scores, summarise } from "../helpers";

const s = scores;

function entry(
  partial: Omit<PlantPartEntry, "rawBaseline" | "partCategory"> & {
    rawScores: ReturnType<typeof scores>;
    monkeyNote?: string;
  },
): PlantPartEntry {
  const { rawScores, ...rest } = partial;
  return {
    ...rest,
    partCategory: "leaves-herbs",
    rawBaseline: {
      summary: summarise(rawScores),
      scores: rawScores,
    },
  };
}

export const LEAVES: PlantPartEntry[] = [
  entry({
    id: "celery-leaf",
    plant: "Celery",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    monkeyNote: "BITTERNESS MONKEY — 5/10",
    rawScores: s({ bitter: 5, salty: 3, green: 7, pungent: 2, sweet: 1 }),
    processes: {
      crushed: effect(
        "Greener, slightly more bitter and aromatic; juice tastes sharper.",
        "Cell rupture releases phthalides and green leaf volatiles; some enzymatic oxidation begins.",
        {
          chemicals: "sedanolide, 3-n-butylphthalide, (E)-2-hexenal",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Bitterness concentrates; fresh green top-notes fade; hay-like celery remains.",
        "Water loss concentrates non-volatiles; heat-sensitive green aldehydes diminish.",
        {
          chemicals: "phthalides retained better than C6 green aldehydes",
          direction: "concentrate",
          confidence: "high",
        },
      ),
      frozen: effect(
        "After thaw, softer and a touch duller; bitterness similar, aroma quieter.",
        "Ice crystals disrupt cells; some volatile loss on thaw.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Milder green bite; bitterness softens slightly without cooked sweetness.",
        "Gentle heat slows enzymes and begins softening cell walls without strong Maillard.",
        { direction: "decrease", confidence: "medium" },
      ),
      boiled: effect(
        "Loses punch; broth picks up celery bitterness and saltiness; leaf becomes flat.",
        "Water-soluble phenolics and some phthalides leach; volatiles steam off.",
        {
          chemicals: "apigenin glycosides, phthalides into liquor",
          direction: "extract",
          confidence: "high",
        },
      ),
      steamed: effect(
        "Softer bitterness than boiled; aroma stays closer to fresh.",
        "Less leaching than boiling; heat still reduces sharp green aldehydes.",
        { direction: "decrease", confidence: "medium" },
      ),
      roasted: effect(
        "Bitter-herbal shifts toward toasted, slightly sweet-savory leaf.",
        "Drying plus Maillard on sugars/amino acids; some bitter phenolics darken.",
        { direction: "shift", confidence: "medium" },
      ),
      fried: effect(
        "Quickly aromatic then bitter-toasted if overdone; oil carries celery perfume.",
        "Hot fat extracts lipophilic phthalides; prolonged heat burns leaf phenolics.",
        { direction: "extract", confidence: "medium" },
      ),
      soakedWater: effect(
        "Water turns faintly bitter-green; leaf milder.",
        "Slow diffusion of soluble bitter compounds into water.",
        { direction: "decrease", confidence: "medium" },
      ),
      steepedTea: effect(
        "Light bitter-herbal tea; mineral finish.",
        "Hot water extracts phthalides and flavone glycosides.",
        {
          chemicals: "apigenin derivatives, phthalides",
          direction: "extract",
          confidence: "high",
        },
      ),
      milkInfusion: effect(
        "Softer, rounder celery note; bitterness muted.",
        "Fat and casein bind some bitter phenolics; milder perception.",
        { direction: "decrease", confidence: "experimental" },
      ),
      oilInfusion: effect(
        "Oil becomes distinctly celery-aromatic; leaf solids lose perfume.",
        "Lipophilic phthalides and terpenoids partition into oil.",
        {
          chemicals: "sedanolide, limonene (minor)",
          direction: "extract",
          confidence: "high",
        },
      ),
      alcoholExtraction: effect(
        "Strong bitter-green tincture; concentrated celery character.",
        "Ethanol extracts both phenolics and many aroma compounds efficiently.",
        { direction: "extract", confidence: "high" },
      ),
      fermented: effect(
        "Sour-savory shift; bitterness rounded by acid and salt.",
        "Lactic acid and salt alter perception; some phenolic metabolism possible.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Salt amplifies celery mineral note; sugar softens bitterness.",
        "Salt enhances volatility/perception; sugar masks bitter receptors.",
        { direction: "shift", confidence: "medium" },
      ),
    },
    sources: [
      "Celery aroma dominated by phthalides (literature consensus)",
      "Monkey reference defined by this project",
    ],
  }),

  entry({
    id: "celery-young-leaf",
    plant: "Celery",
    part: "Young inner leaf",
    safety: "safe-raw",
    saAvailability: "common",
    uncommon: true,
    rawScores: s({ bitter: 3, salty: 2, green: 6, sweet: 2, pungent: 1 }),
    processes: {
      crushed: effect(
        "Fresher and sweeter-green than mature leaf; less bitter punch.",
        "Lower phenolic load in young tissue; more tender cell matrix.",
        { direction: "increase", confidence: "medium" },
      ),
      dried: effect(
        "Milder celery powder than mature leaf; still concentrates.",
        "Same concentration effect, starting from a milder baseline.",
        { direction: "concentrate", confidence: "medium" },
      ),
      boiled: effect(
        "Gentle stock flavour; less harsh than mature leaves.",
        "Lower bitter leachates into the liquor.",
        { direction: "extract", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Delicate celery oil — good for finishing.",
        "Young-leaf phthalides extract with less bitter ballast.",
        { direction: "extract", confidence: "medium" },
      ),
      alcoholExtraction: effect(
        "Bright green tincture, less harsh than mature leaf.",
        "Ethanol pulls aromatics; lower bitter solids.",
        { direction: "extract", confidence: "medium" },
      ),
      roasted: effect(
        "Soft toasted-herbal; bitterness stays moderate.",
        "Mild Maillard on tender leaf.",
        { direction: "shift", confidence: "experimental" },
      ),
      steepedTea: effect(
        "Soft herbal tea.",
        "Hot-water extraction of mild phthalides.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Slightly duller after thaw.",
        "Volatile loss after freeze–thaw.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Pleasant sour-celery leaf note.",
        "Acid balances residual bitterness.",
        { direction: "shift", confidence: "experimental" },
      ),
      fried: effect(
        "Quick aromatic wilt.",
        "Oil carries light phthalides.",
        { direction: "extract", confidence: "medium" },
      ),
      lowTemp: effect(
        "Keeps freshness better than a hard boil.",
        "Limited volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Milder leaf; faint green water.",
        "Slow leaching.",
        { direction: "decrease", confidence: "medium" },
      ),
      steamed: effect(
        "Tender, still aromatic.",
        "Less leaching than boiling.",
        { direction: "decrease", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Gentle creamy-celery.",
        "Fat softens bitterness perception.",
        { direction: "decrease", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salt wakes mineral notes.",
        "Ionic enhancement of flavour.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "fennel-frond",
    plant: "Fennel",
    part: "Frond / leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sweet: 3, green: 6, pungent: 2 }),
    processes: {
      crushed: effect(
        "Anise perfume blooms; sweetness feels higher.",
        "Crushing releases anethole-rich oil glands.",
        {
          chemicals: "trans-anethole, fenchone, limonene",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Anise note concentrates but loses grassy freshness.",
        "Volatiles partly retained; green aldehydes fade.",
        { direction: "concentrate", confidence: "high" },
      ),
      boiled: effect(
        "Fronds go dull; pot liquor lightly anise-sweet.",
        "Anethole is poorly water-soluble; some aroma still steams away.",
        { direction: "decrease", confidence: "medium" },
      ),
      roasted: effect(
        "Licorice deepens; slight toasted sweetness.",
        "Concentration plus mild Maillard.",
        { direction: "shift", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Strong anise oil — excellent creative solvent.",
        "Anethole is highly lipophilic.",
        {
          chemicals: "trans-anethole",
          direction: "extract",
          confidence: "high",
        },
      ),
      alcoholExtraction: effect(
        "Bright fennel tincture.",
        "Ethanol extracts anethole efficiently.",
        { direction: "extract", confidence: "high" },
      ),
      steepedTea: effect(
        "Soft anise tea; low bitterness.",
        "Hot water pulls a fraction of aromatics.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Creamy anise — dessert-friendly.",
        "Milk fat solubilises anethole.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Aroma softens after thaw.",
        "Cell damage and volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      fried: effect(
        "Quick anise hit in the oil.",
        "Fat extraction of anethole.",
        { direction: "extract", confidence: "high" },
      ),
      fermented: effect(
        "Sour-anise pickle note.",
        "Acid frames sweetness; anethole persists.",
        { direction: "shift", confidence: "experimental" },
      ),
      lowTemp: effect(
        "Keeps anise clearer than hard roasting.",
        "Limited thermal degradation.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Little bitterness loss; faint aroma water.",
        "Anethole mostly stays in tissue.",
        { direction: "decrease", confidence: "medium" },
      ),
      steamed: effect(
        "Softer fronds, perfume partly retained.",
        "Steam carries some volatiles.",
        { direction: "decrease", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Sugar amplifies perceived anise sweetness.",
        "Sweetness–anethole sensory synergy.",
        { direction: "increase", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "mint-leaf",
    plant: "Mint (spearmint)",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sweet: 2, green: 7, pungent: 4, astringent: 1 }),
    processes: {
      crushed: effect(
        "Cooling mint intensifies; profile stays close to raw.",
        "Glandular trichomes rupture; carvone/limomene release. Crushing ≈ raw aroma chemically.",
        {
          chemicals: "carvone, limonene, (E)-2-hexenal",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Cooling softens; hay-mint remains; less bright.",
        "Some monoterpenes lost; drying concentrates remaining solids.",
        { direction: "concentrate", confidence: "high" },
      ),
      boiled: effect(
        "Green aldehydes drop; broth lightly minty, leaf flattens.",
        "Boiling reduces green-associated aldehydes; some monoterpenes remain in liquor.",
        {
          chemicals: "loss of (E)-2-hexenal; partial retention of β-pinene etc.",
          direction: "decrease",
          confidence: "high",
        },
      ),
      roasted: effect(
        "Roasted, fatty, less cooling; pyrazine-like notes can appear.",
        "Thermal generation of pyrazines; mint volatiles rearrange/lose.",
        {
          chemicals: "2,3,5-trimethylpyrazine (reported in roasted mint studies)",
          direction: "shift",
          confidence: "high",
        },
      ),
      fried: effect(
        "Fatty-fruity shift; cooling drops fast.",
        "Hot oil changes volatile balance toward lipid-derived notes.",
        { direction: "shift", confidence: "high" },
      ),
      steepedTea: effect(
        "Classic mint tea; cooling in the liquor.",
        "Hot water extracts menthol-family compounds (spearmint: mainly carvone).",
        { direction: "extract", confidence: "high" },
      ),
      milkInfusion: effect(
        "Creamy mint; bitterness almost gone.",
        "Fat carries mint volatiles; dairy softens astringency.",
        { direction: "extract", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Powerful mint oil.",
        "Monoterpenes are oil-soluble.",
        { chemicals: "carvone", direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Bright mint extract for cocktails/syrups.",
        "Ethanol extracts terpenes efficiently.",
        { direction: "extract", confidence: "high" },
      ),
      frozen: effect(
        "Colour darkens; aroma a bit quieter after thaw.",
        "Enzyme activity and volatile loss on thaw.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Keeps cooling better than roasting.",
        "Below strong Maillard thresholds.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Light mint water; leaf milder.",
        "Partial diffusion of polar aroma precursors.",
        { direction: "extract", confidence: "medium" },
      ),
      steamed: effect(
        "Softer mint, less grassy.",
        "Steam strips some green volatiles.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Unusual sour-mint; experimental.",
        "Acid frames remaining terpenes.",
        { direction: "shift", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Sugar makes mint taste sweeter-cooler in syrups.",
        "Sugar matrices trap and release volatiles.",
        { direction: "shift", confidence: "medium" },
      ),
    },
    sources: [
      "GC-IMS cooking-method studies on Mentha spicata volatiles",
    ],
  }),

  entry({
    id: "basil-leaf",
    plant: "Basil",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sweet: 3, green: 6, pungent: 2 }),
    processes: {
      crushed: effect(
        "Clove-anise perfume surges; can darken (browning).",
        "Oil glands rupture; polyphenol oxidase browns cut tissue.",
        {
          chemicals: "estragole, linalool, eugenol (chemotype-dependent)",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Loses bright top-notes; becomes dusty-sweet herbal.",
        "Linalool and other volatiles partially lost on drying.",
        { direction: "decrease", confidence: "high" },
      ),
      boiled: effect(
        "Aroma collapses into the pot; leaf tastes thin.",
        "Heat-sensitive volatiles distill off into steam.",
        { direction: "decrease", confidence: "high" },
      ),
      lowTemp: effect(
        "Best cooked use — aroma preserved if added late.",
        "Minimal thermal stripping of monoterpenes/phenylpropanoids.",
        { direction: "shift", confidence: "high" },
      ),
      oilInfusion: effect(
        "Classic basil oil; green-clove character.",
        "Lipophilic aromatics dissolve into oil.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Bright basil tincture.",
        "Ethanol extracts linalool/estragole well.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Toasted herbal, less floral.",
        "Volatiles degrade; mild browning notes appear.",
        { direction: "shift", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Soft creamy-basil (dessert / panna cotta territory).",
        "Milk fat extracts aromatics gently.",
        { direction: "extract", confidence: "medium" },
      ),
      steepedTea: effect(
        "Mild sweet-herbal tea.",
        "Partial hot-water extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Blackens easily; aroma quieter.",
        "Enzyme browning after thaw unless blanched first.",
        { direction: "decrease", confidence: "high" },
      ),
      fried: effect(
        "Crisp aromatic shards if flash-fried.",
        "Rapid dehydration + oil extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      soakedWater: effect(
        "Little lasting flavour in water.",
        "Key aromatics are poorly water-soluble.",
        { direction: "decrease", confidence: "medium" },
      ),
      steamed: effect(
        "Dulls quickly.",
        "Steam strips volatiles.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Odd sour-basil; rare culinary use.",
        "Acid remains; delicate aromatics fade.",
        { direction: "shift", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Sugar preserves pesto-like sweetness perception.",
        "Osmotic effects + sweet masking.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "rocket-leaf",
    plant: "Rocket / arugula",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 7, pungent: 6, green: 5, astringent: 2, sweet: 1 }),
    processes: {
      crushed: effect(
        "Peppery heat spikes then softens as volatiles escape.",
        "Myrosinase converts glucosinolates to isothiocyanates on tissue damage.",
        {
          chemicals: "glucosinolates → isothiocyanates",
          direction: "increase",
          confidence: "high",
        },
      ),
      boiled: effect(
        "Much milder; bitterness and heat drop; pot can taste cabbagey.",
        "Heat denatures myrosinase; isothiocyanates volatilise/hydrolyse; some leaching.",
        { direction: "decrease", confidence: "high" },
      ),
      roasted: effect(
        "Pepper fades; toasted-bitter remains.",
        "Thermal loss of pungent volatiles; phenolics concentrate.",
        { direction: "shift", confidence: "medium" },
      ),
      dried: effect(
        "Harsh bitter concentrate; pungency weaker.",
        "Enzyme pathway disrupted; bitter solids remain.",
        { direction: "concentrate", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Peppery oil if crushed into oil fresh.",
        "Isothiocyanates have some oil affinity; timing matters.",
        { direction: "extract", confidence: "medium" },
      ),
      alcoholExtraction: effect(
        "Bitter-peppery tincture.",
        "Ethanol extracts glucosinolate breakdown products and phenolics.",
        { direction: "extract", confidence: "medium" },
      ),
      steamed: effect(
        "Milder than raw, punchier than boiled.",
        "Partial enzyme kill and less leaching than boiling.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Sour-peppery; bitterness rounded.",
        "Acid + salt change pungency perception.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Some bitterness into water.",
        "Polar phenolics/glucosinolates diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Keeps more pepper than a rolling boil.",
        "Incomplete myrosinase inactivation if very gentle.",
        { direction: "decrease", confidence: "experimental" },
      ),
      frozen: effect(
        "Pungency can surge on thaw then fade.",
        "Cell damage mixes enzyme and substrate.",
        { direction: "shift", confidence: "medium" },
      ),
      fried: effect(
        "Quick wilt; pepper into the fat.",
        "Heat + oil extract pungent volatiles.",
        { direction: "extract", confidence: "medium" },
      ),
      steepedTea: effect(
        "Bitter mustard-leaf tea — assertive.",
        "Hot water extracts bitter and sulfur notes.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Pepper softened by dairy.",
        "Fat/protein mute pungency.",
        { direction: "decrease", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salt heightens pepper; sugar softens bitter edge.",
        "Taste interaction, not new chemistry.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "spinach-leaf",
    plant: "Spinach",
    part: "Leaf",
    safety: "safe-raw",
    safetyNote: "High oxalate — fine for most people in normal food amounts; boiling reduces soluble oxalate.",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sweet: 2, green: 5, umami: 2, astringent: 2, salty: 1 }),
    processes: {
      crushed: effect(
        "More mineral-green; can taste metallic to some.",
        "Cell juice releases; oxalate and chlorophyll notes more available.",
        { chemicals: "oxalates, green volatiles", direction: "increase", confidence: "medium" },
      ),
      boiled: effect(
        "Milder, sweeter-savory; cooking water takes bitterness/minerals.",
        "Leaching of soluble oxalate and some phenolics; texture softens flavour release.",
        { chemicals: "soluble oxalate into water", direction: "decrease", confidence: "high" },
      ),
      steamed: effect(
        "Keeps more minerals in the leaf than boiling.",
        "Less leaching; heat still softens astringency.",
        { direction: "decrease", confidence: "high" },
      ),
      fried: effect(
        "Sweet-savory wilt; pleasant umami.",
        "Water cooks off; glutamates concentrate slightly.",
        { direction: "increase", confidence: "medium" },
      ),
      frozen: effect(
        "Softer after thaw; good for cooked use, weaker raw salad character.",
        "Cell rupture from ice crystals.",
        { direction: "decrease", confidence: "high" },
      ),
      dried: effect(
        "Strong mineral-green powder.",
        "Concentration of non-volatiles.",
        { direction: "concentrate", confidence: "medium" },
      ),
      roasted: effect(
        "Toasted-green, slightly bitter if dry.",
        "Maillard on leaf sugars/proteins.",
        { direction: "shift", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Mild green oil — not a star aromatic.",
        "Spinach is low in classic essential oils.",
        { direction: "extract", confidence: "low" },
      ),
      alcoholExtraction: effect(
        "Green-mineral tincture; experimental.",
        "Ethanol pulls chlorophyll-related and phenolic notes.",
        { direction: "extract", confidence: "experimental" },
      ),
      steepedTea: effect(
        "Soft vegetable tea.",
        "Hot-water extraction of mild leaf compounds.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Creamed-spinach aroma direction.",
        "Dairy fat rounds mineral notes.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slightly less astringent.",
        "Some oxalate/phenolics diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Tender with fresher green than hard boil.",
        "Limited leaching and volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Sour-green; uncommon but possible.",
        "Lactic acid dominates.",
        { direction: "shift", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salt wakes umami; sugar rarely used.",
        "Sodium enhances savory perception.",
        { direction: "increase", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "amaranth-leaf",
    plant: "Amaranth (morogo)",
    part: "Young leaf",
    safety: "safe-cooked",
    safetyNote: "Widely eaten cooked in South Africa; raw is uncommon and can be astringent/oxalate-heavy depending on species.",
    saAvailability: "common",
    rawScores: s({ bitter: 4, astringent: 4, green: 5, sweet: 1, umami: 2 }),
    processes: {
      crushed: effect(
        "More astringent-green juice.",
        "Phenolics and sap released.",
        { direction: "increase", confidence: "medium" },
      ),
      boiled: effect(
        "Bitterness and astringency drop; soft savory green.",
        "Leaching of phenolics/oxalates; traditional preparation.",
        { direction: "decrease", confidence: "high" },
      ),
      steamed: effect(
        "Milder than raw, deeper green than long boiling.",
        "Heat softens astringency with less dilution.",
        { direction: "decrease", confidence: "medium" },
      ),
      fried: effect(
        "Pleasant wilted savory green.",
        "Water loss concentrates amino-acid savor.",
        { direction: "shift", confidence: "medium" },
      ),
      dried: effect(
        "Strong herbal-mineral powder for soups.",
        "Concentration after drying.",
        { direction: "concentrate", confidence: "medium" },
      ),
      fermented: effect(
        "Sour morogo-style preserve — experimental creative use.",
        "Acid softens astringency.",
        { direction: "shift", confidence: "experimental" },
      ),
      oilInfusion: effect(
        "Mild green oil.",
        "Limited essential-oil load vs culinary herbs.",
        { direction: "extract", confidence: "low" },
      ),
      alcoholExtraction: effect(
        "Bitter-green tincture.",
        "Ethanol extracts phenolics.",
        { direction: "extract", confidence: "experimental" },
      ),
      steepedTea: effect(
        "Vegetable-herbal tea.",
        "Hot water extracts mild leaf compounds.",
        { direction: "extract", confidence: "medium" },
      ),
      roasted: effect(
        "Toasted leafy bitterness.",
        "Dry heat concentrates phenolics.",
        { direction: "increase", confidence: "medium" },
      ),
      frozen: effect(
        "Best destined for cooking after thaw.",
        "Cell rupture.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Softens without washing out as much flavour.",
        "Gentle heat.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slightly less astringent.",
        "Polar compounds diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Creamed-greens direction.",
        "Dairy softens astringency.",
        { direction: "decrease", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salt essential in traditional relish-style cooking.",
        "Enhances savory notes.",
        { direction: "increase", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "spekboom-leaf",
    plant: "Spekboom",
    part: "Leaf",
    safety: "safe-raw",
    safetyNote: "Edible indigenous succulent; culinary use still developing in SA.",
    saAvailability: "grow",
    uncommon: true,
    rawScores: s({ bitter: 2, sour: 4, salty: 2, green: 3, astringent: 2, sweet: 1 }),
    processes: {
      crushed: effect(
        "Juicy sour-mineral burst.",
        "Succulent cells release organic acids and sap.",
        { direction: "increase", confidence: "medium" },
      ),
      fermented: effect(
        "Promising sour pickle / relish direction.",
        "Existing acidity complements lactic fermentation.",
        { direction: "shift", confidence: "experimental" },
      ),
      boiled: effect(
        "Sour softens; becomes mild vegetable.",
        "Acids and minerals leach; texture collapses.",
        { direction: "decrease", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Subtle tart-green oil — creative dressing base.",
        "Limited classic essential oils; some green notes transfer.",
        { direction: "extract", confidence: "experimental" },
      ),
      alcoholExtraction: effect(
        "Tart green tincture for shrubs/spritzes.",
        "Ethanol extracts organic acids and phenolics.",
        { direction: "extract", confidence: "experimental" },
      ),
      dried: effect(
        "Concentrated sour-mineral chew.",
        "Water loss concentrates acids.",
        { direction: "concentrate", confidence: "medium" },
      ),
      roasted: effect(
        "Sour meets light toast.",
        "Dehydration + mild browning.",
        { direction: "shift", confidence: "experimental" },
      ),
      steepedTea: effect(
        "Light tart herbal infusion.",
        "Hot water extracts acids.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Yoghurt-like tart dairy idea.",
        "Acids meet milk proteins — watch curdling if hot/acidic.",
        { direction: "shift", confidence: "experimental" },
      ),
      frozen: effect(
        "Cells collapse; juicier but less crisp.",
        "Ice damage in succulent tissue.",
        { direction: "shift", confidence: "medium" },
      ),
      fried: effect(
        "Quick blister; sour-savory.",
        "Water cooks out; acids remain.",
        { direction: "shift", confidence: "experimental" },
      ),
      lowTemp: effect(
        "Keeps tartness better than long boiling.",
        "Limited leaching.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Water turns lightly tart; leaf milder.",
        "Acid diffusion.",
        { direction: "extract", confidence: "medium" },
      ),
      steamed: effect(
        "Softer, less bright.",
        "Heat + moisture leach acids.",
        { direction: "decrease", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Sugar makes a quick sour-sweet pickle; salt wakes mineral notes.",
        "Osmotic cure with existing organic acids.",
        { direction: "shift", confidence: "medium" },
      ),
    },
    sources: ["Portulacaria afra reviewed as underutilized edible in SA"],
  }),

  entry({
    id: "parsley-leaf",
    plant: "Parsley",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 3, green: 7, pungent: 2, sweet: 1, astringent: 1 }),
    processes: {
      crushed: effect(
        "Bright green surge; slightly more bitter.",
        "Apiol/myristicin-related aromatics and C6 volatiles released; enzymes alter flavone conjugates.",
        {
          chemicals: "apiol, myristicin, apigenin glycosides",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Hay-green; less sparkle.",
        "Volatile loss on drying.",
        { direction: "decrease", confidence: "high" },
      ),
      boiled: effect(
        "Flavour moves to the pot; leaf pales.",
        "Leaching + steam stripping.",
        { direction: "extract", confidence: "high" },
      ),
      oilInfusion: effect(
        "Classic green-herb oil.",
        "Lipophilic aromatics into oil.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Potent green tincture.",
        "Ethanol extracts phenolics and aromatics.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Toasted-herbal bitterness rises.",
        "Dry heat concentrates phenolics.",
        { direction: "increase", confidence: "medium" },
      ),
      steepedTea: effect(
        "Green herbal tea; mild bitter finish.",
        "Hot-water extraction of flavones/aroma fraction.",
        { direction: "extract", confidence: "medium" },
      ),
      fried: effect(
        "Crisp garnish; aromatic oil.",
        "Dehydration + fat extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Darker, softer after thaw.",
        "Cell damage / enzyme activity.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Keeps brightness if added late.",
        "Limited volatile loss.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slight bitterness into water.",
        "Polar phenolics diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      steamed: effect(
        "Milder green.",
        "Steam strips top-notes.",
        { direction: "decrease", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Soft herb-dairy note.",
        "Fat carries aromatics.",
        { direction: "extract", confidence: "experimental" },
      ),
      fermented: effect(
        "Sour-green chimichurri-adjacent if salted.",
        "Acid frames herb notes.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Salt wakes parsley; sugar uncommon.",
        "Sodium enhances aroma perception.",
        { direction: "increase", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "coriander-leaf",
    plant: "Coriander / cilantro",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, green: 6, pungent: 3, sour: 1 }),
    processes: {
      crushed: effect(
        "Soapy-citrus aldehydes bloom (genetic sensitivity varies).",
        "Damage releases (E)-2-alkenals and related leaf aldehydes.",
        {
          chemicals: "(E)-2-decenal, (E)-2-dodecenal",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Much of the fresh character dies; becomes generic herb.",
        "Key aldehydes are highly volatile/unstable on drying.",
        { direction: "decrease", confidence: "high" },
      ),
      boiled: effect(
        "Fresh note vanishes.",
        "Heat drives off characteristic aldehydes.",
        { direction: "decrease", confidence: "high" },
      ),
      lowTemp: effect(
        "Best cooked approach: finish off-heat.",
        "Preserves aldehydes better than prolonged heat.",
        { direction: "shift", confidence: "high" },
      ),
      oilInfusion: effect(
        "Green-citrus oil if infused gently/fresh.",
        "Aldehydes partition into oil but are fragile.",
        { direction: "extract", confidence: "medium" },
      ),
      alcoholExtraction: effect(
        "Bright cilantro extract.",
        "Ethanol captures leaf aldehydes.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Acceptable for cooked dishes; raw aroma weaker.",
        "Volatile loss and cell damage.",
        { direction: "decrease", confidence: "medium" },
      ),
      roasted: effect(
        "Loses identity quickly.",
        "Thermal destruction of signature aldehydes.",
        { direction: "decrease", confidence: "high" },
      ),
      fried: effect(
        "Brief aromatic wilt only.",
        "Rapid volatile loss in hot fat.",
        { direction: "decrease", confidence: "medium" },
      ),
      steepedTea: effect(
        "Mild green tea; not classic cilantro.",
        "Hot water misses much of the aldehyde punch if leaves are old/heated long.",
        { direction: "extract", confidence: "low" },
      ),
      milkInfusion: effect(
        "Soft herb cream — experimental.",
        "Fat can trap remaining aromatics.",
        { direction: "extract", confidence: "experimental" },
      ),
      soakedWater: effect(
        "Little lasting signature in water.",
        "Key notes are poorly retained in plain soaks.",
        { direction: "decrease", confidence: "medium" },
      ),
      steamed: effect(
        "Freshness drops.",
        "Steam strips aldehydes.",
        { direction: "decrease", confidence: "high" },
      ),
      fermented: effect(
        "Sour-herb salsa direction.",
        "Acid preserves some freshness perception.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Salt in chutneys keeps it lively.",
        "Ionic and osmotic effects.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "rosemary-leaf",
    plant: "Rosemary",
    part: "Needle leaf",
    safety: "safe-raw",
    safetyNote: "Culinary amounts only; strong essential oil.",
    saAvailability: "common",
    rawScores: s({ bitter: 4, green: 5, pungent: 5, astringent: 3, sweet: 1 }),
    processes: {
      crushed: effect(
        "Camphor-pine intensity jumps.",
        "Gland rupture releases 1,8-cineole, camphor, α-pinene.",
        {
          chemicals: "1,8-cineole, camphor, α-pinene",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Still potent; slightly woodier.",
        "Many rosemary volatiles survive drying better than soft herbs.",
        { direction: "concentrate", confidence: "high" },
      ),
      roasted: effect(
        "Resinous bitterness + roast synergy with meats/veg.",
        "Oil volatilises into dish; mild pyrolysis notes.",
        { direction: "shift", confidence: "high" },
      ),
      oilInfusion: effect(
        "Powerful rosemary oil.",
        "Classic lipophilic extraction.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Camphoraceous tincture.",
        "Ethanol extracts terpenes and phenolics (carnosic acid family present in leaf).",
        { direction: "extract", confidence: "high" },
      ),
      steepedTea: effect(
        "Strong pine-herbal tea; bitter if steeped long.",
        "Hot water extracts some terpenes and bitter phenolics.",
        { direction: "extract", confidence: "high" },
      ),
      milkInfusion: effect(
        "Creamy resinous infusion (custards, ice cream).",
        "Milk fat dissolves cineole/camphor notes.",
        { direction: "extract", confidence: "medium" },
      ),
      boiled: effect(
        "Hardens then flavours the liquid; leaf itself woody-bitter.",
        "Prolonged heat extracts then can dull top-notes.",
        { direction: "extract", confidence: "medium" },
      ),
      fried: effect(
        "Aromatics into fat quickly; needles stay tough.",
        "Hot oil extraction.",
        { direction: "extract", confidence: "high" },
      ),
      lowTemp: effect(
        "Cleaner pine than scorched rosemary.",
        "Avoids burnt camphor harshness.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Usable; aroma slightly quieter.",
        "Minor volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slow weak extraction.",
        "Terpenes prefer oil/alcohol.",
        { direction: "extract", confidence: "low" },
      ),
      steamed: effect(
        "Perfume into steam; leaf still tough.",
        "Steam distillation-like loss.",
        { direction: "extract", confidence: "medium" },
      ),
      fermented: effect(
        "Usually as a seasoning in ferments, not the substrate.",
        "Antimicrobial phenolics; flavour contribution more than fermentation substrate.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Sugar+rosemary syrups work; salt for savoury cures.",
        "Solvent matrices carry terpenes.",
        { direction: "extract", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "thyme-leaf",
    plant: "Thyme",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 3, green: 4, pungent: 4, astringent: 2 }),
    processes: {
      crushed: effect(
        "Thymol/carvacrol perfume opens.",
        "Glandular oils released.",
        {
          chemicals: "thymol, carvacrol, p-cymene",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Remains strong; classic pantry thyme.",
        "Phenolic monoterpenes relatively stable when dried.",
        { direction: "concentrate", confidence: "high" },
      ),
      oilInfusion: effect(
        "Potent thyme oil.",
        "Lipophilic phenolics extract well.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Sharp herbal tincture.",
        "Ethanol extracts thymol-rich fraction.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Deepens savory-herbal character.",
        "Volatiles into dish + mild toast.",
        { direction: "shift", confidence: "high" },
      ),
      boiled: effect(
        "Flavours stocks well; leaf itself spent.",
        "Extraction into aqueous phase over time.",
        { direction: "extract", confidence: "high" },
      ),
      steepedTea: effect(
        "Antiseptic-herbal tea; bitter if long.",
        "Hot-water extraction of phenolics.",
        { direction: "extract", confidence: "high" },
      ),
      milkInfusion: effect(
        "Soft thyme cream.",
        "Fat carries thymol.",
        { direction: "extract", confidence: "medium" },
      ),
      fried: effect(
        "Aromatics bloom in fat.",
        "Oil extraction.",
        { direction: "extract", confidence: "high" },
      ),
      lowTemp: effect(
        "Cleaner than scorched thyme.",
        "Avoids burnt phenolic harshness.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Slightly duller.",
        "Minor volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Weak slow extract.",
        "Better in hot infusions.",
        { direction: "extract", confidence: "low" },
      ),
      steamed: effect(
        "Perfume partly lost to steam.",
        "Volatility of monoterpenes.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Seasoning role in ferments.",
        "Antimicrobial oils; not a primary fermentable.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Thyme syrups and salt cures both work.",
        "Carrier matrices for volatiles.",
        { direction: "extract", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "sage-leaf",
    plant: "Sage",
    part: "Leaf",
    safety: "safe-raw",
    safetyNote: "Culinary amounts; thujone-containing essential oil — do not use as a strong medicinal tea in excess.",
    saAvailability: "common",
    rawScores: s({ bitter: 5, green: 4, pungent: 3, astringent: 3 }),
    processes: {
      crushed: effect(
        "Camphoraceous bitterness rises (≈ monkey bitterness).",
        "Thujone/cineole-type volatiles released.",
        {
          chemicals: "α/β-thujone, 1,8-cineole, camphor (chemotype-dependent)",
          direction: "increase",
          confidence: "high",
        },
      ),
      fried: effect(
        "Classic crisp sage in butter — bitterness rounds, aroma blooms.",
        "Butterfat extracts aromatics; Maillard on milk solids helps.",
        { direction: "shift", confidence: "high" },
      ),
      dried: effect(
        "Still bitter-aromatic; very shelf-stable.",
        "Many volatiles persist when dried.",
        { direction: "concentrate", confidence: "high" },
      ),
      oilInfusion: effect(
        "Strong sage oil.",
        "Lipophilic extraction.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Bitter camphor tincture.",
        "Ethanol extracts terpenes and phenolics.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Resinous roast-herb.",
        "Dry heat + volatile release.",
        { direction: "shift", confidence: "medium" },
      ),
      boiled: effect(
        "Bitter tea-like liquor; leaf harsh.",
        "Aqueous extraction of bitter compounds.",
        { direction: "extract", confidence: "medium" },
      ),
      steepedTea: effect(
        "Potent bitter-herbal tea — keep short.",
        "Hot water extracts thujone-related and phenolic bitterness.",
        { direction: "extract", confidence: "high" },
      ),
      milkInfusion: effect(
        "Softer than water tea; still assertive.",
        "Fat carries aroma; proteins mute some bitterness.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Cleaner than burnt sage.",
        "Avoids harsh pyrolysis.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Usable; slightly quieter.",
        "Minor losses.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slow bitter water.",
        "Polar bitter fraction diffuses.",
        { direction: "extract", confidence: "medium" },
      ),
      steamed: effect(
        "Aroma softens.",
        "Steam strips volatiles.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Seasoning in fatty ferments/sausages more than solo ferment.",
        "Strong antimicrobials.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Brown-butter-sage with salt is the culinary sweet spot; sugar rare.",
        "Salt enhances aroma; fat+salt synergy.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "oregano-leaf",
    plant: "Oregano",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 3, pungent: 5, green: 4, astringent: 2 }),
    processes: {
      crushed: effect(
        "Peppery-phenolic oregano bloom.",
        "Carvacrol/thymol released from glands.",
        {
          chemicals: "carvacrol, thymol",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Often preferred dried — pungency concentrates.",
        "Water loss; phenolic monoterpenes relatively stable.",
        { direction: "concentrate", confidence: "high" },
      ),
      oilInfusion: effect(
        "Pizza-oil intensity.",
        "Classic oil extraction of carvacrol.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Deep savory-herbal.",
        "Volatiles into dish.",
        { direction: "shift", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Sharp oregano tincture.",
        "Ethanol extracts phenolics.",
        { direction: "extract", confidence: "high" },
      ),
      boiled: effect(
        "Flavours sauce/stock; leaf spent.",
        "Gradual aqueous/steam extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      steepedTea: effect(
        "Phenolic herbal tea.",
        "Hot-water extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      fried: effect(
        "Aromatics into oil fast.",
        "Hot-fat extraction.",
        { direction: "extract", confidence: "high" },
      ),
      milkInfusion: effect(
        "Unusual but softens edges.",
        "Fat carries phenolics.",
        { direction: "extract", confidence: "experimental" },
      ),
      lowTemp: effect(
        "Clean pungency.",
        "Avoids scorched phenolics.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Slightly duller.",
        "Minor volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Weak extract.",
        "Prefer oil/alcohol/heat.",
        { direction: "extract", confidence: "low" },
      ),
      steamed: effect(
        "Some aroma loss to steam.",
        "Volatility.",
        { direction: "decrease", confidence: "medium" },
      ),
      fermented: effect(
        "Common on fermented tomato dishes as seasoning.",
        "Flavour contribution + antimicrobial phenolics.",
        { direction: "shift", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Oregano salt is excellent; sugar less common.",
        "Salt as carrier.",
        { direction: "extract", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "dill-leaf",
    plant: "Dill",
    part: "Frond",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, green: 6, pungent: 2, sweet: 2 }),
    processes: {
      crushed: effect(
        "Fresh dill perfume opens.",
        "Release of α-phellandrene, limonene, dill ether.",
        {
          chemicals: "α-phellandrene, dill ether",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Loses much freshness; becomes flatter herb.",
        "Delicate volatiles poorly retained.",
        { direction: "decrease", confidence: "high" },
      ),
      fermented: effect(
        "Classic with pickles — dill character survives brine.",
        "Key aromatics persist in acidic salty media.",
        { direction: "shift", confidence: "high" },
      ),
      oilInfusion: effect(
        "Fresh dill oil if done gently.",
        "Lipophilic terpenes extract.",
        { direction: "extract", confidence: "medium" },
      ),
      alcoholExtraction: effect(
        "Bright dill tincture.",
        "Ethanol extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      boiled: effect(
        "Freshness fades quickly.",
        "Heat-sensitive volatiles lost.",
        { direction: "decrease", confidence: "high" },
      ),
      lowTemp: effect(
        "Add late to keep dill identity.",
        "Preserves dill ether better.",
        { direction: "shift", confidence: "high" },
      ),
      steepedTea: effect(
        "Soft anise-grass tea.",
        "Partial hot-water extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Creamy dill — sauce territory.",
        "Fat carries aromatics.",
        { direction: "extract", confidence: "medium" },
      ),
      roasted: effect(
        "Loses dill; generic toast-herb.",
        "Thermal destruction of signature volatiles.",
        { direction: "decrease", confidence: "medium" },
      ),
      fried: effect(
        "Brief aroma then gone.",
        "Hot fat strips delicate notes.",
        { direction: "decrease", confidence: "medium" },
      ),
      frozen: effect(
        "Acceptable for cooked use.",
        "Some volatile loss.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Light dill water.",
        "Limited solubility of key terpenes.",
        { direction: "extract", confidence: "low" },
      ),
      steamed: effect(
        "Softens and dulls.",
        "Steam stripping.",
        { direction: "decrease", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Salt+dill cures and gravlax-style uses shine.",
        "Salt enhances aroma; osmotic cure.",
        { direction: "shift", confidence: "high" },
      ),
    },
  }),

  entry({
    id: "lettuce-leaf",
    plant: "Lettuce",
    part: "Leaf (butterback / crisphead)",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sweet: 2, green: 3, astringent: 1 }),
    processes: {
      crushed: effect(
        "Watery green; slight bitter latex if from stem base.",
        "Lactucarium-related sesquiterpene lactones more in stem/base.",
        { chemicals: "lactucin-related (higher in stem)", direction: "increase", confidence: "medium" },
      ),
      boiled: effect(
        "Bland soft green; bitterness can show more as sweetness washes out.",
        "Leaching of sugars; texture collapse.",
        { direction: "decrease", confidence: "medium" },
      ),
      roasted: na("Lettuce collapses without interesting roast chemistry for most cultivars."),
      oilInfusion: na("Too watery and low-oil to make a meaningful infusion."),
      alcoholExtraction: effect(
        "Faint bitter-green extract from stemmy parts.",
        "Ethanol can pull sesquiterpene lactones from bitter types.",
        { direction: "extract", confidence: "experimental" },
      ),
      dried: effect(
        "Hay-like, not rewarding.",
        "High water, low aromatic oil.",
        { direction: "decrease", confidence: "medium" },
      ),
      fried: effect(
        "Wilted; briefly sweet-savory in soups/stir-fries (common in Asian cooking).",
        "Quick heat softens cell walls; mild sugar concentration.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Ruins salad texture; ok only for cooking.",
        "Severe cell rupture.",
        { direction: "decrease", confidence: "high" },
      ),
      steepedTea: effect(
        "Very mild; bitter types yield more.",
        "Weak aqueous extraction.",
        { direction: "extract", confidence: "low" },
      ),
      milkInfusion: na("Not a meaningful milk-flavouring leaf."),
      soakedWater: effect(
        "Crisps cells (ice-water) without big flavour change.",
        "Physical turgor, not chemistry.",
        { direction: "shift", confidence: "high" },
      ),
      steamed: effect(
        "Soft bland green.",
        "Heat + moisture.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Gentle wilt for soups.",
        "Limited chemistry.",
        { direction: "shift", confidence: "medium" },
      ),
      fermented: effect(
        "Possible but watery; not a classic ferment vegetable alone.",
        "Low sugar relative to cabbage.",
        { direction: "shift", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salted wilted lettuce salads exist; sugar rare.",
        "Osmosis draws water.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "cabbage-leaf",
    plant: "Cabbage",
    part: "Leaf",
    safety: "safe-raw",
    saAvailability: "common",
    rawScores: s({ bitter: 3, sweet: 3, green: 4, pungent: 3 }),
    processes: {
      crushed: effect(
        "Sulfur-mustard notes rise.",
        "Myrosinase acts on glucosinolates when cells break.",
        {
          chemicals: "glucosinolates → isothiocyanates / nitriles",
          direction: "increase",
          confidence: "high",
        },
      ),
      fermented: effect(
        "Sauerkraut: sour, less raw sulfur harshness, more savory.",
        "Lactic acid bacteria; glucosinolate pathways alter; sugars → acids.",
        { direction: "shift", confidence: "high" },
      ),
      boiled: effect(
        "Sweetens relatively; sulfur can go eggy if overcooked.",
        "Heat inactivates myrosinase; prolonged boil forms more dimethyl sulfide notes.",
        {
          chemicals: "dimethyl sulfide etc. on overcooking",
          direction: "shift",
          confidence: "high",
        },
      ),
      roasted: effect(
        "Sweet-savory caramelised edges; bitterness softens.",
        "Maillard + sugar concentration as water leaves.",
        { direction: "increase", confidence: "high" },
      ),
      steamed: effect(
        "Cleaner than boiled; milder pungency.",
        "Less leaching; enzyme partly killed.",
        { direction: "decrease", confidence: "high" },
      ),
      dried: effect(
        "Sweet-sulfur concentrate — uncommon alone.",
        "Dehydration concentrates sugars and sulfur precursors.",
        { direction: "concentrate", confidence: "medium" },
      ),
      oilInfusion: effect(
        "Mild; better as sauté medium than long infusion.",
        "Limited classic essential oil vs herbs.",
        { direction: "extract", confidence: "low" },
      ),
      alcoholExtraction: effect(
        "Sulfur-bitter experimental extract.",
        "Ethanol can pull glucosinolate products.",
        { direction: "extract", confidence: "experimental" },
      ),
      frozen: effect(
        "Soft after thaw; fine for cooking.",
        "Cell rupture.",
        { direction: "decrease", confidence: "high" },
      ),
      fried: effect(
        "Sweet-browned cabbage.",
        "Maillard in hot fat.",
        { direction: "increase", confidence: "high" },
      ),
      lowTemp: effect(
        "Keeps fresher sulfur-sweet balance.",
        "Less DMS formation than hard boiling.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Slightly milder raw bite.",
        "Some soluble compounds diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      steepedTea: na("Not a traditional or rewarding tea leaf."),
      milkInfusion: effect(
        "Creamed cabbage direction when cooked in dairy.",
        "Fat rounds sulfur notes.",
        { direction: "decrease", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Salt is essential for kraut; sugar can speed ferment slightly.",
        "Osmosis + fermentation feedstock.",
        { direction: "shift", confidence: "high" },
      ),
    },
  }),

  entry({
    id: "potato-leaf",
    plant: "Potato",
    part: "Leaf / stem",
    safety: "toxic",
    safetyNote: "Contains solanine and related glycoalkaloids — do not eat at any typical culinary level.",
    saAvailability: "grow",
    rawScores: s({ bitter: 9, astringent: 4, green: 3 }),
    processes: {
      crushed: effect(
        "Irrelevant — toxic.",
        "Glycoalkaloids are present in green aerial parts.",
        {
          chemicals: "α-solanine, α-chaconine",
          direction: "irrelevant",
          confidence: "high",
          relevant: false,
        },
      ),
      boiled: effect(
        "Cooking does not make potato leaves safe to eat.",
        "Glycoalkaloids are heat-stable enough that normal cooking is not a detox method.",
        {
          chemicals: "solanine (heat-stable)",
          direction: "irrelevant",
          confidence: "high",
          relevant: false,
        },
      ),
      dried: na("Toxic — excluded from experiments."),
      frozen: na("Toxic — excluded from experiments."),
      lowTemp: na("Toxic — excluded from experiments."),
      steamed: na("Toxic — excluded from experiments."),
      roasted: na("Toxic — excluded from experiments."),
      fried: na("Toxic — excluded from experiments."),
      soakedWater: na("Toxic — excluded from experiments."),
      steepedTea: na("Toxic — excluded from experiments."),
      milkInfusion: na("Toxic — excluded from experiments."),
      oilInfusion: na("Toxic — excluded from experiments."),
      alcoholExtraction: na("Toxic — excluded from experiments."),
      fermented: na("Toxic — excluded from experiments."),
      sugarSalt: na("Toxic — excluded from experiments."),
    },
    sources: ["Solanaceae glycoalkaloid toxicity in green potato tissues"],
  }),

  entry({
    id: "tomato-leaf",
    plant: "Tomato",
    part: "Leaf",
    safety: "not-recommended",
    safetyNote: "Tomato leaves contain tomatine; not a normal food. Tiny aromatic use is sometimes discussed but this lab marks not-recommended.",
    saAvailability: "grow",
    uncommon: true,
    rawScores: s({ bitter: 8, green: 6, pungent: 2, astringent: 3 }),
    processes: {
      crushed: effect(
        "Intense green-tomato vine aroma — but do not treat as food.",
        "Volatile profile is aromatic; tomatine makes ingestion inadvisable.",
        {
          chemicals: "tomatine; green-leaf volatiles",
          direction: "increase",
          confidence: "medium",
          relevant: false,
        },
      ),
      oilInfusion: effect(
        "Would capture vine aroma in theory — still not recommended for eating.",
        "Lipophilic volatiles vs polar glycoalkaloids behave differently; safety unresolved for DIY use.",
        { direction: "irrelevant", confidence: "low", relevant: false },
      ),
      alcoholExtraction: na("Not recommended — do not tincture for consumption."),
      boiled: na("Not recommended."),
      dried: na("Not recommended."),
      frozen: na("Not recommended."),
      lowTemp: na("Not recommended."),
      steamed: na("Not recommended."),
      roasted: na("Not recommended."),
      fried: na("Not recommended."),
      soakedWater: na("Not recommended."),
      steepedTea: na("Not recommended."),
      milkInfusion: na("Not recommended."),
      fermented: na("Not recommended."),
      sugarSalt: na("Not recommended."),
    },
  }),

  entry({
    id: "aloe-gel-inner",
    plant: "Aloe (Aloe vera / related)",
    part: "Inner leaf gel",
    safety: "small-quantities",
    safetyNote: "Only the clear inner gel of suitable culinary/gel files; latex (yellow sap) is laxative and should be removed. Species matter — not all aloes are for eating.",
    saAvailability: "common",
    rawScores: s({ bitter: 2, sour: 1, astringent: 2, green: 1, sweet: 1 }),
    processes: {
      crushed: effect(
        "Slimy, faintly bitter-green, very mild.",
        "Polysaccharides (acemannan-type) dominate mouthfeel more than taste.",
        {
          chemicals: "acemannan-type polysaccharides",
          direction: "shift",
          confidence: "medium",
        },
      ),
      boiled: effect(
        "Becomes more neutral; texture thins.",
        "Heat degrades some polysaccharides; any residual bitter latex notes may persist if not cleaned.",
        { direction: "decrease", confidence: "medium" },
      ),
      dried: effect(
        "Neutral powdery gel solids — texture ingredient more than flavour.",
        "Dehydration of polysaccharides.",
        { direction: "concentrate", confidence: "medium" },
      ),
      alcoholExtraction: effect(
        "Not a flavour powerhouse; may pull residual bitter anthracenes if latex remains.",
        "Clean gel is low-aromatic; contamination from latex changes everything.",
        { chemicals: "aloin if latex present", direction: "extract", confidence: "medium" },
      ),
      oilInfusion: na("Gel is aqueous/polysaccharide — oil infusion is a poor match unless emulsified."),
      steepedTea: effect(
        "Very mild; quality depends on latex removal.",
        "Hot water extracts residual bitter compounds if present.",
        { direction: "extract", confidence: "medium" },
      ),
      frozen: effect(
        "Texture breaks; flavour unchanged and mild.",
        "Polysaccharide gel network disrupted.",
        { direction: "shift", confidence: "medium" },
      ),
      roasted: na("Not meaningful for flavour chemistry."),
      fried: na("Not meaningful for flavour chemistry."),
      lowTemp: effect(
        "Keeps gel character better than hard boiling.",
        "Less polysaccharide breakdown.",
        { direction: "shift", confidence: "medium" },
      ),
      soakedWater: effect(
        "Dilutes already mild taste.",
        "Water-soluble fraction disperses.",
        { direction: "decrease", confidence: "high" },
      ),
      steamed: effect(
        "Milder, thinner.",
        "Heat + moisture.",
        { direction: "decrease", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Used in some drinks; flavour stays background.",
        "Mouthfeel contribution mainly.",
        { direction: "shift", confidence: "experimental" },
      ),
      fermented: effect(
        "Experimental; not a classic ferment substrate alone.",
        "Polysaccharides ≠ simple fermentable sugar package.",
        { direction: "shift", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Sugar drinks/juices are the common vehicle.",
        "Sugar masks mild bitterness.",
        { direction: "decrease", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "bay-leaf",
    plant: "Bay leaf",
    part: "Leaf",
    safety: "safe-cooked",
    safetyNote: "Used whole for infusion; remove before eating — tough leaf is a choking hazard more than a toxin in culinary use.",
    saAvailability: "common",
    rawScores: s({ bitter: 4, green: 3, pungent: 3, astringent: 2 }),
    processes: {
      crushed: effect(
        "Eucalyptus-floral bay opens.",
        "1,8-cineole and related terpenes released.",
        {
          chemicals: "1,8-cineole, linalool",
          direction: "increase",
          confidence: "high",
        },
      ),
      dried: effect(
        "Standard form — balanced bay aroma.",
        "Drying is traditional; volatiles reasonably retained.",
        { direction: "concentrate", confidence: "high" },
      ),
      boiled: effect(
        "Classic stock seasoning; leaf itself not eaten.",
        "Prolonged simmer extracts cineole-family notes into liquid.",
        { direction: "extract", confidence: "high" },
      ),
      oilInfusion: effect(
        "Fragrant bay oil.",
        "Lipophilic terpenes.",
        { direction: "extract", confidence: "high" },
      ),
      alcoholExtraction: effect(
        "Bay tincture for sauces.",
        "Ethanol extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Custard/ice-cream bay — excellent.",
        "Dairy fat extracts cineole gently.",
        { direction: "extract", confidence: "high" },
      ),
      roasted: effect(
        "Used under roasts; perfume into fat/juices.",
        "Dry heat volatilises aromatics into the dish.",
        { direction: "extract", confidence: "high" },
      ),
      steepedTea: effect(
        "Camphoraceous herbal tea.",
        "Hot-water extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      fried: effect(
        "Aromatics into frying fat.",
        "Oil extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      lowTemp: effect(
        "Cleaner bay than scorched leaf.",
        "Avoid burnt cineole harshness.",
        { direction: "shift", confidence: "medium" },
      ),
      frozen: effect(
        "Fine; dried is still preferred.",
        "Minor differences.",
        { direction: "decrease", confidence: "low" },
      ),
      soakedWater: effect(
        "Slow weak extract cold.",
        "Needs heat for decent extraction.",
        { direction: "extract", confidence: "low" },
      ),
      steamed: effect(
        "Some aroma into steam.",
        "Volatility.",
        { direction: "extract", confidence: "medium" },
      ),
      fermented: effect(
        "Seasoning leaf in ferments/brines.",
        "Aroma contribution.",
        { direction: "extract", confidence: "medium" },
      ),
      sugarSalt: effect(
        "Bay in sugar syrups and salt cures both work.",
        "Carrier extraction.",
        { direction: "extract", confidence: "medium" },
      ),
    },
  }),

  entry({
    id: "blackjack-leaf",
    plant: "Blackjack (Bidens pilosa)",
    part: "Young leaf",
    safety: "safe-cooked",
    safetyNote: "Traditional leafy vegetable in parts of SA; usually cooked. Identify carefully.",
    saAvailability: "grow",
    uncommon: true,
    rawScores: s({ bitter: 6, green: 5, astringent: 3 }),
    processes: {
      crushed: effect(
        "Bitter-green intensifies.",
        "Phenolic release from damaged tissue.",
        { direction: "increase", confidence: "medium" },
      ),
      boiled: effect(
        "Bitterness drops; becomes a cooked green.",
        "Leaching of bitter phenolics — traditional approach.",
        { direction: "decrease", confidence: "high" },
      ),
      steamed: effect(
        "Milder than raw, more bitter than long boiling.",
        "Less leaching.",
        { direction: "decrease", confidence: "medium" },
      ),
      fried: effect(
        "Savory wilted green.",
        "Water loss + heat.",
        { direction: "shift", confidence: "medium" },
      ),
      dried: effect(
        "Bitter powder for mixed greens.",
        "Concentration.",
        { direction: "concentrate", confidence: "medium" },
      ),
      fermented: effect(
        "Experimental sour-bitter green.",
        "Acid can reframe bitterness.",
        { direction: "shift", confidence: "experimental" },
      ),
      oilInfusion: effect(
        "Mild bitter-green oil.",
        "Limited essential-oil fame; phenolics partly transfer.",
        { direction: "extract", confidence: "low" },
      ),
      alcoholExtraction: effect(
        "Bitter tincture.",
        "Ethanol extracts phenolics.",
        { direction: "extract", confidence: "experimental" },
      ),
      steepedTea: effect(
        "Bitter herbal tea.",
        "Hot-water extraction.",
        { direction: "extract", confidence: "medium" },
      ),
      roasted: effect(
        "Toasted bitterness.",
        "Dry heat concentrates.",
        { direction: "increase", confidence: "medium" },
      ),
      frozen: effect(
        "Cook after thaw.",
        "Cell rupture.",
        { direction: "decrease", confidence: "medium" },
      ),
      lowTemp: effect(
        "Softens with less wash-out.",
        "Gentle heat.",
        { direction: "decrease", confidence: "medium" },
      ),
      soakedWater: effect(
        "Debitters somewhat.",
        "Polar bitter compounds diffuse.",
        { direction: "decrease", confidence: "medium" },
      ),
      milkInfusion: effect(
        "Dairy may soften bitterness.",
        "Binding/masking.",
        { direction: "decrease", confidence: "experimental" },
      ),
      sugarSalt: effect(
        "Salt in cooked relish style.",
        "Enhancement.",
        { direction: "shift", confidence: "medium" },
      ),
    },
  }),
];
