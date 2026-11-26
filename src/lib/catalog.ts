/**
 * The 38 classes of the New Plant Diseases Dataset (PlantVillage).
 * Profiles are symptom targets — color mix, how spotty the damage is,
 * and how much of the leaf is usually affected — used by the on-device matcher.
 */

export type CropId =
  | "apple"
  | "blueberry"
  | "cherry"
  | "corn"
  | "grape"
  | "orange"
  | "peach"
  | "pepper"
  | "potato"
  | "raspberry"
  | "soybean"
  | "squash"
  | "strawberry"
  | "tomato";

export type SymptomKey =
  | "green"
  | "yellow"
  | "brown"
  | "black"
  | "white"
  | "orange"
  | "red"
  | "pale";

export type Profile = Record<SymptomKey, number> & {
  /** 0 = large blotches, 1 = many small spots */
  spots: number;
  /** Share of the leaf that is usually symptomatic, 0–1 */
  coverage: number;
};

export type Disease = {
  id: string;
  /** Folder-style label from the public dataset. */
  datasetLabel: string;
  crop: CropId;
  name: string;
  healthy: boolean;
  summary: string;
  profile: Profile;
  /** Symptom the matcher should insist on seeing. */
  primary: SymptomKey;
  /** Shifts severity one step for fast-moving diseases. */
  bias: -1 | 0 | 1;
  actions: string[];
  prevention: string[];
};

export const CROPS: { id: CropId; label: string }[] = [
  { id: "apple", label: "Apple" },
  { id: "blueberry", label: "Blueberry" },
  { id: "cherry", label: "Cherry" },
  { id: "corn", label: "Corn" },
  { id: "grape", label: "Grape" },
  { id: "orange", label: "Orange" },
  { id: "peach", label: "Peach" },
  { id: "pepper", label: "Bell pepper" },
  { id: "potato", label: "Potato" },
  { id: "raspberry", label: "Raspberry" },
  { id: "soybean", label: "Soybean" },
  { id: "squash", label: "Squash" },
  { id: "strawberry", label: "Strawberry" },
  { id: "tomato", label: "Tomato" },
];

export const DATASET_URL =
  "https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset";

const KEYS: SymptomKey[] = [
  "green",
  "yellow",
  "brown",
  "black",
  "white",
  "orange",
  "red",
  "pale",
];

function profile(
  green: number,
  yellow: number,
  brown: number,
  black: number,
  white: number,
  orange: number,
  red: number,
  pale: number,
  spots: number,
  coverage: number,
): Profile {
  return { green, yellow, brown, black, white, orange, red, pale, spots, coverage };
}

function healthy(crop: CropId, id: string, datasetLabel: string, plant: string): Disease {
  return {
    id,
    datasetLabel,
    crop,
    name: `Healthy ${plant}`,
    healthy: true,
    summary: `No clear disease pattern on this ${plant.toLowerCase()} leaf. Keep scouting — early spots are easier to stop.`,
    profile: profile(0.9, 0.03, 0.02, 0.01, 0.01, 0.01, 0.01, 0.01, 0.2, 0.05),
    primary: "green",
    bias: 0,
    actions: [
      "No spray is suggested from this scan.",
      "Water at the soil, not over the leaves.",
      "Look at the same plant again in a few days, including the undersides.",
    ],
    prevention: [
      "Leave enough space for leaves to dry after rain.",
      "Pull weeds that keep the canopy wet.",
      "Start with clean seed, certified seed, or trusted seedlings.",
    ],
  };
}

function disease(entry: Disease): Disease {
  return entry;
}

export const DISEASES: Disease[] = [
  disease({
    id: "apple-scab",
    datasetLabel: "Apple___Apple_scab",
    crop: "apple",
    name: "Apple scab",
    healthy: false,
    summary:
      "Olive-brown, velvety spots on the leaf. Scab also marks the fruit and spreads in cool wet spring weather.",
    profile: profile(0.68, 0.06, 0.17, 0.04, 0.01, 0.01, 0.01, 0.02, 0.7, 0.22),
    primary: "brown",
    bias: 0,
    actions: [
      "Pick off the worst spotted leaves and bag them. Do not compost them.",
      "Ask for a fungicide labeled for apple scab and cover new growth before the next rain.",
      "Rake and remove fallen leaves — they carry the disease into next spring.",
    ],
    prevention: [
      "Choose scab-resistant apple varieties when you replant.",
      "Prune so air moves through the tree.",
      "Spray timing matters most from bud break until leaves are fully open.",
    ],
  }),
  disease({
    id: "apple-black-rot",
    datasetLabel: "Apple___Black_rot",
    crop: "apple",
    name: "Apple black rot",
    healthy: false,
    summary:
      "Brown spots that grow dark rings, often around a purple edge. Fruit can rot into black mummies.",
    profile: profile(0.62, 0.04, 0.14, 0.14, 0.01, 0.01, 0.02, 0.02, 0.55, 0.26),
    primary: "black",
    bias: 1,
    actions: [
      "Cut out dead twigs and remove mummified fruit still hanging on the tree.",
      "Bag infected leaves and fruit. Do not leave them under the tree.",
      "Use a fungicide labeled for black rot on the remaining healthy growth.",
    ],
    prevention: [
      "Prune out cankers in dry weather and clean the tool between cuts.",
      "Keep the orchard floor clear of last year's leaves and fruit.",
      "Avoid wounding fruit at harvest.",
    ],
  }),
  disease({
    id: "apple-cedar-rust",
    datasetLabel: "Apple___Cedar_apple_rust",
    crop: "apple",
    name: "Cedar apple rust",
    healthy: false,
    summary:
      "Bright orange or yellow spots. This fungus needs both apple and juniper (cedar) nearby to complete its life cycle.",
    profile: profile(0.72, 0.05, 0.03, 0.01, 0.01, 0.15, 0.01, 0.02, 0.82, 0.18),
    primary: "orange",
    bias: 0,
    actions: [
      "Remove spotted leaves if only a few shoots are hit.",
      "Ask for a rust fungicide labeled for apple and spray at the pink-bud stage next season.",
      "If you control the land, remove nearby wild juniper that shows orange galls.",
    ],
    prevention: [
      "Plant rust-resistant apple varieties.",
      "Do not plant eastern red cedar beside the orchard.",
      "Scout in late spring, when orange spots first show.",
    ],
  }),
  healthy("apple", "apple-healthy", "Apple___healthy", "apple"),

  healthy("blueberry", "blueberry-healthy", "Blueberry___healthy", "blueberry"),

  disease({
    id: "cherry-mildew",
    datasetLabel: "Cherry_(including_sour)___Powdery_mildew",
    crop: "cherry",
    name: "Cherry powdery mildew",
    healthy: false,
    summary: "White powdery patches on the leaf, sometimes with curling. It likes warm days and damp nights.",
    profile: profile(0.58, 0.05, 0.02, 0.01, 0.27, 0.01, 0.01, 0.05, 0.6, 0.32),
    primary: "white",
    bias: 0,
    actions: [
      "Pick off the worst leaves and throw them away.",
      "Spray a powdery-mildew treatment labeled for cherry, such as sulfur or potassium bicarbonate where the label allows.",
      "Spray so the undersides are wet, and do it early in the day.",
    ],
    prevention: [
      "Open the canopy so sun and air reach the leaves.",
      "Avoid heavy nitrogen, which grows soft new shoots.",
      "Water the soil, not the foliage.",
    ],
  }),
  healthy("cherry", "cherry-healthy", "Cherry_(including_sour)___healthy", "cherry"),

  disease({
    id: "corn-gray-leaf-spot",
    datasetLabel: "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    crop: "corn",
    name: "Corn gray leaf spot",
    healthy: false,
    summary:
      "Long rectangular gray-brown lesions that stay between the veins. Severe cases dry the leaves early and cut yield.",
    profile: profile(0.64, 0.08, 0.12, 0.02, 0.02, 0.01, 0.01, 0.1, 0.62, 0.24),
    primary: "brown",
    bias: 0,
    actions: [
      "Note which field and hybrid — do not rush to spray a few lower leaves.",
      "If lesions are climbing toward the ear leaf, ask about a fungicide labeled for gray leaf spot.",
      "Plan to bury or break down residue after harvest. The fungus survives in corn trash.",
    ],
    prevention: [
      "Rotate out of corn for a season where you can.",
      "Choose a hybrid with a better gray-leaf-spot rating.",
      "Tillage that buries residue lowers next year's spores.",
    ],
  }),
  disease({
    id: "corn-common-rust",
    datasetLabel: "Corn_(maize)___Common_rust_",
    crop: "corn",
    name: "Corn common rust",
    healthy: false,
    summary: "Small cinnamon or orange pustules that rub off on your finger. Common in cool, wet spells.",
    profile: profile(0.73, 0.03, 0.04, 0.01, 0.01, 0.15, 0.01, 0.02, 0.88, 0.18),
    primary: "orange",
    bias: 0,
    actions: [
      "Confirm the powder rubs off — that is the rust spore mass.",
      "On sweet corn, a labeled fungicide helps if pustules appear before tasseling.",
      "Field corn often outgrows light rust. Spray only if it reaches the ear leaf early.",
    ],
    prevention: [
      "Use rust-resistant hybrids.",
      "Avoid planting very late, when cool dew lasts longer.",
      "Scout the lower leaves first. Rust starts there.",
    ],
  }),
  disease({
    id: "corn-northern-leaf-blight",
    datasetLabel: "Corn_(maize)___Northern_Leaf_Blight",
    crop: "corn",
    name: "Northern corn leaf blight",
    healthy: false,
    summary: "Long cigar-shaped tan or gray-brown streaks, often with a darker margin. It likes warm humid weather.",
    profile: profile(0.6, 0.08, 0.22, 0.04, 0.01, 0.01, 0.02, 0.02, 0.34, 0.32),
    primary: "brown",
    bias: 1,
    actions: [
      "Check how close the streaks are to the ear leaf. That leaf feeds the cob.",
      "A fungicide labeled for northern leaf blight pays when lesions reach the ear leaf before dough stage.",
      "After harvest, manage residue so spores are not waiting on the surface.",
    ],
    prevention: [
      "Plant a resistant hybrid. This is the strongest protection.",
      "Rotate crops where blight was heavy.",
      "Do not irrigate late in the day if the leaves stay wet all night.",
    ],
  }),
  healthy("corn", "corn-healthy", "Corn_(maize)___healthy", "corn"),

  disease({
    id: "grape-black-rot",
    datasetLabel: "Grape___Black_rot",
    crop: "grape",
    name: "Grape black rot",
    healthy: false,
    summary: "Tan spots with a dark border on leaves, and fruit that shrivels into hard black mummies.",
    profile: profile(0.64, 0.05, 0.13, 0.12, 0.01, 0.01, 0.02, 0.02, 0.58, 0.24),
    primary: "black",
    bias: 1,
    actions: [
      "Remove mummified berries and infected tendrils. They release spores all season.",
      "Bag them or bury them. Do not drop them in the row.",
      "Apply a fungicide labeled for grape black rot, especially from bloom through pea-size berries.",
    ],
    prevention: [
      "Train vines so clusters dry quickly after rain.",
      "Sanitation in winter does more than any single spray.",
      "Scout leaves for the small tan spots with a ring of tiny black dots.",
    ],
  }),
  disease({
    id: "grape-esca",
    datasetLabel: "Grape___Esca_(Black_Measles)",
    crop: "grape",
    name: "Grape esca (black measles)",
    healthy: false,
    summary:
      "Tiger-stripe bands of yellow, red, and brown between the veins. A trunk disease, not just a leaf spot.",
    profile: profile(0.5, 0.18, 0.12, 0.04, 0.02, 0.01, 0.07, 0.06, 0.42, 0.38),
    primary: "yellow",
    bias: 0,
    actions: [
      "Mark the vine. Esca lives in the wood, so leaf sprays will not cure it.",
      "If the vine collapses in hot weather, cut it back to healthy wood or remove it.",
      "Do not prune this vine and then cut a healthy vine with the same dirty tool.",
    ],
    prevention: [
      "Prune in dry weather and clean tools between vines.",
      "Avoid large cuts when you can. Big wounds let the fungus in.",
      "Remove dead stumps from the vineyard.",
    ],
  }),
  disease({
    id: "grape-leaf-blight",
    datasetLabel: "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    crop: "grape",
    name: "Grape leaf blight",
    healthy: false,
    summary: "Irregular brown patches that can dry large parts of the leaf. Worse in warm, wet canopies.",
    profile: profile(0.58, 0.1, 0.18, 0.06, 0.01, 0.01, 0.03, 0.03, 0.48, 0.3),
    primary: "brown",
    bias: 0,
    actions: [
      "Strip badly blighted leaves around the cluster so air can move.",
      "Use a fungicide labeled for grape leaf blight if spots are spreading before veraison.",
      "Keep debris out of the row.",
    ],
    prevention: [
      "Leaf removal on the morning-sun side helps clusters dry.",
      "Avoid overhead irrigation.",
      "Start protection before long rainy spells, not after the leaf is already brown.",
    ],
  }),
  healthy("grape", "grape-healthy", "Grape___healthy", "grape"),

  disease({
    id: "orange-greening",
    datasetLabel: "Orange___Haunglongbing_(Citrus_greening)",
    crop: "orange",
    name: "Citrus greening",
    healthy: false,
    summary:
      "Blotchy yellow mottle that is not the same on both halves of the leaf. Fruit stays green and tastes bitter. There is no cure.",
    profile: profile(0.48, 0.26, 0.04, 0.01, 0.02, 0.02, 0.02, 0.15, 0.5, 0.4),
    primary: "yellow",
    bias: 1,
    actions: [
      "Do not try to spray this away. Mark the tree and contact your local agriculture office.",
      "If greening is confirmed, remove the tree so psyllids cannot carry it to the others.",
      "Do not move budwood, cuttings, or the tree off the farm.",
    ],
    prevention: [
      "Buy only certified disease-free nursery trees.",
      "Control the Asian citrus psyllid, the insect that spreads it.",
      "Scout for yellow mottling that looks different from simple nutrient yellowing.",
    ],
  }),

  disease({
    id: "peach-bacterial-spot",
    datasetLabel: "Peach___Bacterial_spot",
    crop: "peach",
    name: "Peach bacterial spot",
    healthy: false,
    summary: "Small dark angular spots, sometimes with a yellow halo. Fruit gets cracked, gummy spots.",
    profile: profile(0.74, 0.05, 0.08, 0.08, 0.01, 0.01, 0.02, 0.01, 0.86, 0.14),
    primary: "black",
    bias: 0,
    actions: [
      "Remove the worst leaves. This is a bacterium, so many fungicides will not help.",
      "Ask for a copper or other bactericide labeled for peach bacterial spot.",
      "Spray before rain, not after the spots are already everywhere.",
    ],
    prevention: [
      "Plant less susceptible varieties.",
      "Do not work the trees when they are wet.",
      "Windbreaks reduce the leaf rubbing that lets bacteria in.",
    ],
  }),
  healthy("peach", "peach-healthy", "Peach___healthy", "peach"),

  disease({
    id: "pepper-bacterial-spot",
    datasetLabel: "Pepper,_bell___Bacterial_spot",
    crop: "pepper",
    name: "Pepper bacterial spot",
    healthy: false,
    summary: "Small dark, water-soaked spots that turn brown and may drop out of the leaf. Fruit spots sink in.",
    profile: profile(0.74, 0.04, 0.07, 0.09, 0.01, 0.01, 0.02, 0.02, 0.84, 0.15),
    primary: "black",
    bias: 0,
    actions: [
      "Pull seedlings that are already heavily spotted. They will infect the row.",
      "Use a copper product labeled for bacterial spot, and rotate it with another labeled mode if you spray often.",
      "Stop overhead watering. Splashing water spreads the bacteria.",
    ],
    prevention: [
      "Start with clean seed or disease-free transplants.",
      "Rotate out of pepper and tomato for two seasons if you can.",
      "Disinfect stakes and tools between crops.",
    ],
  }),
  healthy("pepper", "pepper-healthy", "Pepper,_bell___healthy", "bell pepper"),

  disease({
    id: "potato-early-blight",
    datasetLabel: "Potato___Early_blight",
    crop: "potato",
    name: "Potato early blight",
    healthy: false,
    summary:
      "Brown spots with target-like rings, often on older leaves first, sometimes with a yellow halo.",
    profile: profile(0.66, 0.1, 0.16, 0.03, 0.01, 0.01, 0.01, 0.02, 0.76, 0.24),
    primary: "brown",
    bias: 0,
    actions: [
      "Remove the lowest spotted leaves if the canopy is still mostly green.",
      "Use a fungicide labeled for early blight when rings show before the rows close.",
      "Keep plants watered evenly. Drought-stressed potatoes get early blight sooner.",
    ],
    prevention: [
      "Rotate so potatoes and tomatoes are not in the same bed every year.",
      "Feed the crop. Weak, hungry plants spot first.",
      "Mulch to stop soil from splashing onto lower leaves.",
    ],
  }),
  disease({
    id: "potato-late-blight",
    datasetLabel: "Potato___Late_blight",
    crop: "potato",
    name: "Potato late blight",
    healthy: false,
    summary:
      "Large water-soaked dark blotches, often with a pale edge in wet weather. This is the famine blight. It moves fast.",
    profile: profile(0.6, 0.04, 0.2, 0.12, 0.01, 0.01, 0.01, 0.01, 0.36, 0.36),
    primary: "brown",
    bias: 1,
    actions: [
      "Destroy heavily hit plants. Bag them. Do not compost them.",
      "Protect neighboring plants the same day with a fungicide labeled for late blight.",
      "Harvest only after vines are dead and skins are set, and keep infected tubers out of the store.",
    ],
    prevention: [
      "Plant certified seed. Late blight rides in infected tubers.",
      "Hill soil over tubers so spores cannot wash down onto them.",
      "Scout after cool wet nights. A two-day delay can lose the patch.",
    ],
  }),
  healthy("potato", "potato-healthy", "Potato___healthy", "potato"),

  healthy("raspberry", "raspberry-healthy", "Raspberry___healthy", "raspberry"),
  healthy("soybean", "soybean-healthy", "Soybean___healthy", "soybean"),

  disease({
    id: "squash-powdery-mildew",
    datasetLabel: "Squash___Powdery_mildew",
    crop: "squash",
    name: "Squash powdery mildew",
    healthy: false,
    summary: "White talc-like patches on the top of the leaf. Leaves yellow and die from the crown outward.",
    profile: profile(0.58, 0.04, 0.02, 0.01, 0.28, 0.01, 0.01, 0.05, 0.57, 0.33),
    primary: "white",
    bias: 0,
    actions: [
      "Remove the worst leaves so the fungus has less to spread from.",
      "Spray potassium bicarbonate, horticultural oil, or sulfur only if the product is labeled for squash.",
      "Coat both sides of the leaf. Mildew starts on the underside.",
    ],
    prevention: [
      "Give each plant room. Crowded squash stays humid.",
      "Water in the morning at the base.",
      "Resistant varieties still need air — resistance is not immunity.",
    ],
  }),

  disease({
    id: "strawberry-leaf-scorch",
    datasetLabel: "Strawberry___Leaf_scorch",
    crop: "strawberry",
    name: "Strawberry leaf scorch",
    healthy: false,
    summary: "Purple to brown blotches that dry the leaf from the edge. Many small dark spots can merge.",
    profile: profile(0.58, 0.08, 0.2, 0.03, 0.01, 0.01, 0.06, 0.03, 0.36, 0.34),
    primary: "brown",
    bias: 0,
    actions: [
      "Clip off scorched leaves after harvest and take them out of the bed.",
      "Use a fungicide labeled for strawberry leaf scorch if the bed is perennial and spots return every year.",
      "Thin crowded plants so the center of the crown can dry.",
    ],
    prevention: [
      "Start with certified plants.",
      "Avoid overhead water late in the day.",
      "Renovate the bed after harvest instead of leaving old leaves in place.",
    ],
  }),
  healthy("strawberry", "strawberry-healthy", "Strawberry___healthy", "strawberry"),

  disease({
    id: "tomato-bacterial-spot",
    datasetLabel: "Tomato___Bacterial_spot",
    crop: "tomato",
    name: "Tomato bacterial spot",
    healthy: false,
    summary: "Many small dark brown to black spots, sometimes with a yellow halo. Spots on fruit are raised then scabby.",
    profile: profile(0.75, 0.04, 0.07, 0.09, 0.01, 0.01, 0.02, 0.01, 0.88, 0.14),
    primary: "black",
    bias: 0,
    actions: [
      "Remove badly spotted lower leaves and bag them.",
      "Use a copper bactericide labeled for tomato. Plain fungicides often miss bacteria.",
      "Stop working plants while they are wet.",
    ],
    prevention: [
      "Buy clean transplants. Reject trays that already show spots.",
      "Rotate away from tomato and pepper.",
      "Mulch so rain does not splash soil onto leaves.",
    ],
  }),
  disease({
    id: "tomato-early-blight",
    datasetLabel: "Tomato___Early_blight",
    crop: "tomato",
    name: "Tomato early blight",
    healthy: false,
    summary: "Brown target spots with rings, usually on older leaves first, often ringed with yellow.",
    profile: profile(0.72, 0.12, 0.1, 0.02, 0.01, 0.01, 0.01, 0.01, 0.68, 0.22),
    primary: "brown",
    bias: 0,
    actions: [
      "Snap off the spotted lower leaves and keep them out of the compost if they are heavily marked.",
      "Apply a fungicide labeled for early blight, and cover the plant before a stretch of rain.",
      "Stake or tie plants up so leaves are off the soil.",
    ],
    prevention: [
      "Mulch under the plants.",
      "Rotate. The fungus survives in tomato and potato residue.",
      "Do not wet the leaves when you water.",
    ],
  }),
  disease({
    id: "tomato-late-blight",
    datasetLabel: "Tomato___Late_blight",
    crop: "tomato",
    name: "Tomato late blight",
    healthy: false,
    summary:
      "Large greasy dark blotches on leaves and stems, spreading in cool wet weather. Fruit gets firm brown rot. Act the same day.",
    profile: profile(0.64, 0.02, 0.21, 0.1, 0.01, 0.0, 0.01, 0.01, 0.4, 0.34),
    primary: "brown",
    bias: 1,
    actions: [
      "Pull and bag plants that are already blotched on the stems. Do not compost them.",
      "Spray remaining tomato and potato plants with a product labeled for late blight.",
      "Warn neighbors. Spores travel on the wind.",
    ],
    prevention: [
      "Give plants full sun and wide spacing.",
      "Water early, at the base.",
      "Destroy volunteer potatoes. They are a common source.",
    ],
  }),
  disease({
    id: "tomato-leaf-mold",
    datasetLabel: "Tomato___Leaf_Mold",
    crop: "tomato",
    name: "Tomato leaf mold",
    healthy: false,
    summary:
      "Pale yellow patches on top and olive-gray fuzzy mold underneath. Common in greenhouses and tight tunnels.",
    profile: profile(0.58, 0.16, 0.04, 0.01, 0.08, 0.01, 0.01, 0.11, 0.52, 0.3),
    primary: "yellow",
    bias: 0,
    actions: [
      "Strip infected leaves and open doors or sides so the air dries.",
      "Use a fungicide labeled for tomato leaf mold if the tunnel stays humid.",
      "Check the underside. The olive fuzz is the clue.",
    ],
    prevention: [
      "Ventilate. Leaf mold needs long wet leaves.",
      "Space plants and sucker them so the row is not a wall of foliage.",
      "Resistant varieties help in tunnels.",
    ],
  }),
  disease({
    id: "tomato-septoria",
    datasetLabel: "Tomato___Septoria_leaf_spot",
    crop: "tomato",
    name: "Tomato Septoria leaf spot",
    healthy: false,
    summary: "Many small round spots with dark edges and pale centers, starting on the bottom leaves.",
    profile: profile(0.7, 0.09, 0.09, 0.03, 0.02, 0.01, 0.01, 0.05, 0.93, 0.16),
    primary: "brown",
    bias: 0,
    actions: [
      "Remove the lower spotted leaves as soon as you see the tiny pale-centered dots.",
      "Mulch so soil cannot splash up.",
      "A fungicide labeled for Septoria helps protect the leaves you still need.",
    ],
    prevention: [
      "Rotate beds and clean stakes.",
      "Water at the base, in the morning.",
      "Do not work among wet plants.",
    ],
  }),
  disease({
    id: "tomato-spider-mites",
    datasetLabel: "Tomato___Spider_mites Two-spotted_spider_mite",
    crop: "tomato",
    name: "Tomato spider mites",
    healthy: false,
    summary:
      "Fine pale stippling that turns the leaf bronze or dusty. Not a fungus — tiny mites, worse in hot dry weather. Webbing means they are already many.",
    profile: profile(0.66, 0.1, 0.02, 0.01, 0.05, 0.01, 0.01, 0.14, 0.8, 0.22),
    primary: "pale",
    bias: 0,
    actions: [
      "Spray the undersides hard with water to knock mites off.",
      "If they come back, use insecticidal soap or a miticide labeled for tomato. A fungicide will not stop them.",
      "Isolate the worst plants so mites do not walk across the row.",
    ],
    prevention: [
      "Do not let plants wilt hard. Drought-stressed leaves fill with mites.",
      "Keep dust down on paths.",
      "Check undersides weekly in hot weather.",
    ],
  }),
  disease({
    id: "tomato-target-spot",
    datasetLabel: "Tomato___Target_Spot",
    crop: "tomato",
    name: "Tomato target spot",
    healthy: false,
    summary: "Brown spots with concentric rings, similar to early blight, often with a yellow halo and shot-holes later.",
    profile: profile(0.66, 0.05, 0.16, 0.08, 0.01, 0.01, 0.01, 0.02, 0.55, 0.28),
    primary: "brown",
    bias: 0,
    actions: [
      "Remove spotted leaves and old debris under the plants.",
      "Stake plants and improve airflow.",
      "Use a fungicide labeled for target spot, and rotate the product group if you spray more than once.",
    ],
    prevention: [
      "Avoid overhead irrigation.",
      "Rotate away from tomato for a season.",
      "Start with vigorous transplants, not ones already spotted in the tray.",
    ],
  }),
  disease({
    id: "tomato-yellow-leaf-curl",
    datasetLabel: "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    crop: "tomato",
    name: "Tomato yellow leaf curl",
    healthy: false,
    summary:
      "Leaves curl upward, turn yellow at the edges, and the plant stays small. A virus spread by whiteflies. Sprays do not cure it.",
    profile: profile(0.44, 0.32, 0.03, 0.01, 0.02, 0.01, 0.02, 0.15, 0.36, 0.46),
    primary: "yellow",
    bias: 1,
    actions: [
      "Pull up badly curled plants and bag them. There is no cure in the plant.",
      "Control whiteflies on the plants you keep, or they will infect the next flush.",
      "Do not take cuttings from a curled plant.",
    ],
    prevention: [
      "Look for TYLCV resistance on the seed packet.",
      "Use a yellow sticky card so you notice whiteflies early.",
      "Keep weeds down. They shelter whiteflies.",
    ],
  }),
  disease({
    id: "tomato-mosaic",
    datasetLabel: "Tomato___Tomato_mosaic_virus",
    crop: "tomato",
    name: "Tomato mosaic virus",
    healthy: false,
    summary:
      "Mottled light and dark green, sometimes with twisted leaves. It spreads on hands, tools, and tobacco. No spray cures it.",
    profile: profile(0.52, 0.22, 0.02, 0.01, 0.03, 0.01, 0.02, 0.17, 0.72, 0.36),
    primary: "yellow",
    bias: 0,
    actions: [
      "Remove mottled plants. Bag them. Do not compost them.",
      "Wash hands and tools with soapy water before you touch a healthy plant.",
      "If you use tobacco, wash well before fieldwork. The related tobacco mosaic virus travels that way.",
    ],
    prevention: [
      "Buy seed that was tested or treated for mosaic.",
      "Do not handle seedlings after handling tobacco.",
      "Rogue the first mottled plant. One plant can infect the row.",
    ],
  }),
  healthy("tomato", "tomato-healthy", "Tomato___healthy", "tomato"),
];

export const CLASS_COUNT = DISEASES.length;

if (import.meta.env.DEV && CLASS_COUNT !== 38) {
  throw new Error(`Expected 38 disease classes, found ${CLASS_COUNT}`);
}

if (import.meta.env.DEV) {
  for (const entry of DISEASES) {
    const sum = KEYS.reduce((total, key) => total + entry.profile[key], 0);
    if (Math.abs(sum - 1) > 0.021) {
      throw new Error(`Profile ${entry.id} sums to ${sum.toFixed(3)}`);
    }
  }
}

export function cropLabel(id: CropId): string {
  return CROPS.find((crop) => crop.id === id)?.label ?? id;
}

export function severityFor(
  entry: Disease,
  lesionRatio: number,
): "Low" | "Medium" | "High" {
  if (entry.healthy) return "Low";
  const base = lesionRatio < 0.12 ? 0 : lesionRatio < 0.3 ? 1 : 2;
  const level = Math.max(0, Math.min(2, base + entry.bias));
  return (["Low", "Medium", "High"] as const)[level];
}

export function severityCopy(level: "Low" | "Medium" | "High", healthyLeaf: boolean): string {
  if (healthyLeaf) return "Leaf tissue looks mostly clean.";
  if (level === "Low") return "Only a small part of the leaf is affected.";
  if (level === "Medium") return "Symptoms cover a noticeable share of the leaf.";
  return "A large share of the leaf is affected. Act soon.";
}
