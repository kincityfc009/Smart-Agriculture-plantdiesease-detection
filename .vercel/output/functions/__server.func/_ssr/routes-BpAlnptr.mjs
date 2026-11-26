import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Moon, c as BookOpen, i as ScanLine, n as TriangleAlert, o as Leaf, r as Sun, s as Download, t as Upload } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BpAlnptr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CROPS = [
	{
		id: "apple",
		label: "Apple"
	},
	{
		id: "blueberry",
		label: "Blueberry"
	},
	{
		id: "cherry",
		label: "Cherry"
	},
	{
		id: "corn",
		label: "Corn"
	},
	{
		id: "grape",
		label: "Grape"
	},
	{
		id: "orange",
		label: "Orange"
	},
	{
		id: "peach",
		label: "Peach"
	},
	{
		id: "pepper",
		label: "Bell pepper"
	},
	{
		id: "potato",
		label: "Potato"
	},
	{
		id: "raspberry",
		label: "Raspberry"
	},
	{
		id: "soybean",
		label: "Soybean"
	},
	{
		id: "squash",
		label: "Squash"
	},
	{
		id: "strawberry",
		label: "Strawberry"
	},
	{
		id: "tomato",
		label: "Tomato"
	}
];
var DATASET_URL = "https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset";
function profile(green, yellow, brown, black, white, orange, red, pale, spots, coverage) {
	return {
		green,
		yellow,
		brown,
		black,
		white,
		orange,
		red,
		pale,
		spots,
		coverage
	};
}
function healthy(crop, id, datasetLabel, plant) {
	return {
		id,
		datasetLabel,
		crop,
		name: `Healthy ${plant}`,
		healthy: true,
		summary: `No clear disease pattern on this ${plant.toLowerCase()} leaf. Keep scouting — early spots are easier to stop.`,
		profile: profile(.9, .03, .02, .01, .01, .01, .01, .01, .2, .05),
		primary: "green",
		bias: 0,
		actions: [
			"No spray is suggested from this scan.",
			"Water at the soil, not over the leaves.",
			"Look at the same plant again in a few days, including the undersides."
		],
		prevention: [
			"Leave enough space for leaves to dry after rain.",
			"Pull weeds that keep the canopy wet.",
			"Start with clean seed, certified seed, or trusted seedlings."
		]
	};
}
function disease(entry) {
	return entry;
}
var DISEASES = [
	disease({
		id: "apple-scab",
		datasetLabel: "Apple___Apple_scab",
		crop: "apple",
		name: "Apple scab",
		healthy: false,
		summary: "Olive-brown, velvety spots on the leaf. Scab also marks the fruit and spreads in cool wet spring weather.",
		profile: profile(.68, .06, .17, .04, .01, .01, .01, .02, .7, .22),
		primary: "brown",
		bias: 0,
		actions: [
			"Pick off the worst spotted leaves and bag them. Do not compost them.",
			"Ask for a fungicide labeled for apple scab and cover new growth before the next rain.",
			"Rake and remove fallen leaves — they carry the disease into next spring."
		],
		prevention: [
			"Choose scab-resistant apple varieties when you replant.",
			"Prune so air moves through the tree.",
			"Spray timing matters most from bud break until leaves are fully open."
		]
	}),
	disease({
		id: "apple-black-rot",
		datasetLabel: "Apple___Black_rot",
		crop: "apple",
		name: "Apple black rot",
		healthy: false,
		summary: "Brown spots that grow dark rings, often around a purple edge. Fruit can rot into black mummies.",
		profile: profile(.62, .04, .14, .14, .01, .01, .02, .02, .55, .26),
		primary: "black",
		bias: 1,
		actions: [
			"Cut out dead twigs and remove mummified fruit still hanging on the tree.",
			"Bag infected leaves and fruit. Do not leave them under the tree.",
			"Use a fungicide labeled for black rot on the remaining healthy growth."
		],
		prevention: [
			"Prune out cankers in dry weather and clean the tool between cuts.",
			"Keep the orchard floor clear of last year's leaves and fruit.",
			"Avoid wounding fruit at harvest."
		]
	}),
	disease({
		id: "apple-cedar-rust",
		datasetLabel: "Apple___Cedar_apple_rust",
		crop: "apple",
		name: "Cedar apple rust",
		healthy: false,
		summary: "Bright orange or yellow spots. This fungus needs both apple and juniper (cedar) nearby to complete its life cycle.",
		profile: profile(.72, .05, .03, .01, .01, .15, .01, .02, .82, .18),
		primary: "orange",
		bias: 0,
		actions: [
			"Remove spotted leaves if only a few shoots are hit.",
			"Ask for a rust fungicide labeled for apple and spray at the pink-bud stage next season.",
			"If you control the land, remove nearby wild juniper that shows orange galls."
		],
		prevention: [
			"Plant rust-resistant apple varieties.",
			"Do not plant eastern red cedar beside the orchard.",
			"Scout in late spring, when orange spots first show."
		]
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
		profile: profile(.58, .05, .02, .01, .27, .01, .01, .05, .6, .32),
		primary: "white",
		bias: 0,
		actions: [
			"Pick off the worst leaves and throw them away.",
			"Spray a powdery-mildew treatment labeled for cherry, such as sulfur or potassium bicarbonate where the label allows.",
			"Spray so the undersides are wet, and do it early in the day."
		],
		prevention: [
			"Open the canopy so sun and air reach the leaves.",
			"Avoid heavy nitrogen, which grows soft new shoots.",
			"Water the soil, not the foliage."
		]
	}),
	healthy("cherry", "cherry-healthy", "Cherry_(including_sour)___healthy", "cherry"),
	disease({
		id: "corn-gray-leaf-spot",
		datasetLabel: "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
		crop: "corn",
		name: "Corn gray leaf spot",
		healthy: false,
		summary: "Long rectangular gray-brown lesions that stay between the veins. Severe cases dry the leaves early and cut yield.",
		profile: profile(.64, .08, .12, .02, .02, .01, .01, .1, .62, .24),
		primary: "brown",
		bias: 0,
		actions: [
			"Note which field and hybrid — do not rush to spray a few lower leaves.",
			"If lesions are climbing toward the ear leaf, ask about a fungicide labeled for gray leaf spot.",
			"Plan to bury or break down residue after harvest. The fungus survives in corn trash."
		],
		prevention: [
			"Rotate out of corn for a season where you can.",
			"Choose a hybrid with a better gray-leaf-spot rating.",
			"Tillage that buries residue lowers next year's spores."
		]
	}),
	disease({
		id: "corn-common-rust",
		datasetLabel: "Corn_(maize)___Common_rust_",
		crop: "corn",
		name: "Corn common rust",
		healthy: false,
		summary: "Small cinnamon or orange pustules that rub off on your finger. Common in cool, wet spells.",
		profile: profile(.73, .03, .04, .01, .01, .15, .01, .02, .88, .18),
		primary: "orange",
		bias: 0,
		actions: [
			"Confirm the powder rubs off — that is the rust spore mass.",
			"On sweet corn, a labeled fungicide helps if pustules appear before tasseling.",
			"Field corn often outgrows light rust. Spray only if it reaches the ear leaf early."
		],
		prevention: [
			"Use rust-resistant hybrids.",
			"Avoid planting very late, when cool dew lasts longer.",
			"Scout the lower leaves first. Rust starts there."
		]
	}),
	disease({
		id: "corn-northern-leaf-blight",
		datasetLabel: "Corn_(maize)___Northern_Leaf_Blight",
		crop: "corn",
		name: "Northern corn leaf blight",
		healthy: false,
		summary: "Long cigar-shaped tan or gray-brown streaks, often with a darker margin. It likes warm humid weather.",
		profile: profile(.6, .08, .22, .04, .01, .01, .02, .02, .34, .32),
		primary: "brown",
		bias: 1,
		actions: [
			"Check how close the streaks are to the ear leaf. That leaf feeds the cob.",
			"A fungicide labeled for northern leaf blight pays when lesions reach the ear leaf before dough stage.",
			"After harvest, manage residue so spores are not waiting on the surface."
		],
		prevention: [
			"Plant a resistant hybrid. This is the strongest protection.",
			"Rotate crops where blight was heavy.",
			"Do not irrigate late in the day if the leaves stay wet all night."
		]
	}),
	healthy("corn", "corn-healthy", "Corn_(maize)___healthy", "corn"),
	disease({
		id: "grape-black-rot",
		datasetLabel: "Grape___Black_rot",
		crop: "grape",
		name: "Grape black rot",
		healthy: false,
		summary: "Tan spots with a dark border on leaves, and fruit that shrivels into hard black mummies.",
		profile: profile(.64, .05, .13, .12, .01, .01, .02, .02, .58, .24),
		primary: "black",
		bias: 1,
		actions: [
			"Remove mummified berries and infected tendrils. They release spores all season.",
			"Bag them or bury them. Do not drop them in the row.",
			"Apply a fungicide labeled for grape black rot, especially from bloom through pea-size berries."
		],
		prevention: [
			"Train vines so clusters dry quickly after rain.",
			"Sanitation in winter does more than any single spray.",
			"Scout leaves for the small tan spots with a ring of tiny black dots."
		]
	}),
	disease({
		id: "grape-esca",
		datasetLabel: "Grape___Esca_(Black_Measles)",
		crop: "grape",
		name: "Grape esca (black measles)",
		healthy: false,
		summary: "Tiger-stripe bands of yellow, red, and brown between the veins. A trunk disease, not just a leaf spot.",
		profile: profile(.5, .18, .12, .04, .02, .01, .07, .06, .42, .38),
		primary: "yellow",
		bias: 0,
		actions: [
			"Mark the vine. Esca lives in the wood, so leaf sprays will not cure it.",
			"If the vine collapses in hot weather, cut it back to healthy wood or remove it.",
			"Do not prune this vine and then cut a healthy vine with the same dirty tool."
		],
		prevention: [
			"Prune in dry weather and clean tools between vines.",
			"Avoid large cuts when you can. Big wounds let the fungus in.",
			"Remove dead stumps from the vineyard."
		]
	}),
	disease({
		id: "grape-leaf-blight",
		datasetLabel: "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
		crop: "grape",
		name: "Grape leaf blight",
		healthy: false,
		summary: "Irregular brown patches that can dry large parts of the leaf. Worse in warm, wet canopies.",
		profile: profile(.58, .1, .18, .06, .01, .01, .03, .03, .48, .3),
		primary: "brown",
		bias: 0,
		actions: [
			"Strip badly blighted leaves around the cluster so air can move.",
			"Use a fungicide labeled for grape leaf blight if spots are spreading before veraison.",
			"Keep debris out of the row."
		],
		prevention: [
			"Leaf removal on the morning-sun side helps clusters dry.",
			"Avoid overhead irrigation.",
			"Start protection before long rainy spells, not after the leaf is already brown."
		]
	}),
	healthy("grape", "grape-healthy", "Grape___healthy", "grape"),
	disease({
		id: "orange-greening",
		datasetLabel: "Orange___Haunglongbing_(Citrus_greening)",
		crop: "orange",
		name: "Citrus greening",
		healthy: false,
		summary: "Blotchy yellow mottle that is not the same on both halves of the leaf. Fruit stays green and tastes bitter. There is no cure.",
		profile: profile(.48, .26, .04, .01, .02, .02, .02, .15, .5, .4),
		primary: "yellow",
		bias: 1,
		actions: [
			"Do not try to spray this away. Mark the tree and contact your local agriculture office.",
			"If greening is confirmed, remove the tree so psyllids cannot carry it to the others.",
			"Do not move budwood, cuttings, or the tree off the farm."
		],
		prevention: [
			"Buy only certified disease-free nursery trees.",
			"Control the Asian citrus psyllid, the insect that spreads it.",
			"Scout for yellow mottling that looks different from simple nutrient yellowing."
		]
	}),
	disease({
		id: "peach-bacterial-spot",
		datasetLabel: "Peach___Bacterial_spot",
		crop: "peach",
		name: "Peach bacterial spot",
		healthy: false,
		summary: "Small dark angular spots, sometimes with a yellow halo. Fruit gets cracked, gummy spots.",
		profile: profile(.74, .05, .08, .08, .01, .01, .02, .01, .86, .14),
		primary: "black",
		bias: 0,
		actions: [
			"Remove the worst leaves. This is a bacterium, so many fungicides will not help.",
			"Ask for a copper or other bactericide labeled for peach bacterial spot.",
			"Spray before rain, not after the spots are already everywhere."
		],
		prevention: [
			"Plant less susceptible varieties.",
			"Do not work the trees when they are wet.",
			"Windbreaks reduce the leaf rubbing that lets bacteria in."
		]
	}),
	healthy("peach", "peach-healthy", "Peach___healthy", "peach"),
	disease({
		id: "pepper-bacterial-spot",
		datasetLabel: "Pepper,_bell___Bacterial_spot",
		crop: "pepper",
		name: "Pepper bacterial spot",
		healthy: false,
		summary: "Small dark, water-soaked spots that turn brown and may drop out of the leaf. Fruit spots sink in.",
		profile: profile(.74, .04, .07, .09, .01, .01, .02, .02, .84, .15),
		primary: "black",
		bias: 0,
		actions: [
			"Pull seedlings that are already heavily spotted. They will infect the row.",
			"Use a copper product labeled for bacterial spot, and rotate it with another labeled mode if you spray often.",
			"Stop overhead watering. Splashing water spreads the bacteria."
		],
		prevention: [
			"Start with clean seed or disease-free transplants.",
			"Rotate out of pepper and tomato for two seasons if you can.",
			"Disinfect stakes and tools between crops."
		]
	}),
	healthy("pepper", "pepper-healthy", "Pepper,_bell___healthy", "bell pepper"),
	disease({
		id: "potato-early-blight",
		datasetLabel: "Potato___Early_blight",
		crop: "potato",
		name: "Potato early blight",
		healthy: false,
		summary: "Brown spots with target-like rings, often on older leaves first, sometimes with a yellow halo.",
		profile: profile(.66, .1, .16, .03, .01, .01, .01, .02, .76, .24),
		primary: "brown",
		bias: 0,
		actions: [
			"Remove the lowest spotted leaves if the canopy is still mostly green.",
			"Use a fungicide labeled for early blight when rings show before the rows close.",
			"Keep plants watered evenly. Drought-stressed potatoes get early blight sooner."
		],
		prevention: [
			"Rotate so potatoes and tomatoes are not in the same bed every year.",
			"Feed the crop. Weak, hungry plants spot first.",
			"Mulch to stop soil from splashing onto lower leaves."
		]
	}),
	disease({
		id: "potato-late-blight",
		datasetLabel: "Potato___Late_blight",
		crop: "potato",
		name: "Potato late blight",
		healthy: false,
		summary: "Large water-soaked dark blotches, often with a pale edge in wet weather. This is the famine blight. It moves fast.",
		profile: profile(.6, .04, .2, .12, .01, .01, .01, .01, .36, .36),
		primary: "brown",
		bias: 1,
		actions: [
			"Destroy heavily hit plants. Bag them. Do not compost them.",
			"Protect neighboring plants the same day with a fungicide labeled for late blight.",
			"Harvest only after vines are dead and skins are set, and keep infected tubers out of the store."
		],
		prevention: [
			"Plant certified seed. Late blight rides in infected tubers.",
			"Hill soil over tubers so spores cannot wash down onto them.",
			"Scout after cool wet nights. A two-day delay can lose the patch."
		]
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
		profile: profile(.58, .04, .02, .01, .28, .01, .01, .05, .57, .33),
		primary: "white",
		bias: 0,
		actions: [
			"Remove the worst leaves so the fungus has less to spread from.",
			"Spray potassium bicarbonate, horticultural oil, or sulfur only if the product is labeled for squash.",
			"Coat both sides of the leaf. Mildew starts on the underside."
		],
		prevention: [
			"Give each plant room. Crowded squash stays humid.",
			"Water in the morning at the base.",
			"Resistant varieties still need air — resistance is not immunity."
		]
	}),
	disease({
		id: "strawberry-leaf-scorch",
		datasetLabel: "Strawberry___Leaf_scorch",
		crop: "strawberry",
		name: "Strawberry leaf scorch",
		healthy: false,
		summary: "Purple to brown blotches that dry the leaf from the edge. Many small dark spots can merge.",
		profile: profile(.58, .08, .2, .03, .01, .01, .06, .03, .36, .34),
		primary: "brown",
		bias: 0,
		actions: [
			"Clip off scorched leaves after harvest and take them out of the bed.",
			"Use a fungicide labeled for strawberry leaf scorch if the bed is perennial and spots return every year.",
			"Thin crowded plants so the center of the crown can dry."
		],
		prevention: [
			"Start with certified plants.",
			"Avoid overhead water late in the day.",
			"Renovate the bed after harvest instead of leaving old leaves in place."
		]
	}),
	healthy("strawberry", "strawberry-healthy", "Strawberry___healthy", "strawberry"),
	disease({
		id: "tomato-bacterial-spot",
		datasetLabel: "Tomato___Bacterial_spot",
		crop: "tomato",
		name: "Tomato bacterial spot",
		healthy: false,
		summary: "Many small dark brown to black spots, sometimes with a yellow halo. Spots on fruit are raised then scabby.",
		profile: profile(.75, .04, .07, .09, .01, .01, .02, .01, .88, .14),
		primary: "black",
		bias: 0,
		actions: [
			"Remove badly spotted lower leaves and bag them.",
			"Use a copper bactericide labeled for tomato. Plain fungicides often miss bacteria.",
			"Stop working plants while they are wet."
		],
		prevention: [
			"Buy clean transplants. Reject trays that already show spots.",
			"Rotate away from tomato and pepper.",
			"Mulch so rain does not splash soil onto leaves."
		]
	}),
	disease({
		id: "tomato-early-blight",
		datasetLabel: "Tomato___Early_blight",
		crop: "tomato",
		name: "Tomato early blight",
		healthy: false,
		summary: "Brown target spots with rings, usually on older leaves first, often ringed with yellow.",
		profile: profile(.72, .12, .1, .02, .01, .01, .01, .01, .68, .22),
		primary: "brown",
		bias: 0,
		actions: [
			"Snap off the spotted lower leaves and keep them out of the compost if they are heavily marked.",
			"Apply a fungicide labeled for early blight, and cover the plant before a stretch of rain.",
			"Stake or tie plants up so leaves are off the soil."
		],
		prevention: [
			"Mulch under the plants.",
			"Rotate. The fungus survives in tomato and potato residue.",
			"Do not wet the leaves when you water."
		]
	}),
	disease({
		id: "tomato-late-blight",
		datasetLabel: "Tomato___Late_blight",
		crop: "tomato",
		name: "Tomato late blight",
		healthy: false,
		summary: "Large greasy dark blotches on leaves and stems, spreading in cool wet weather. Fruit gets firm brown rot. Act the same day.",
		profile: profile(.64, .02, .21, .1, .01, 0, .01, .01, .4, .34),
		primary: "brown",
		bias: 1,
		actions: [
			"Pull and bag plants that are already blotched on the stems. Do not compost them.",
			"Spray remaining tomato and potato plants with a product labeled for late blight.",
			"Warn neighbors. Spores travel on the wind."
		],
		prevention: [
			"Give plants full sun and wide spacing.",
			"Water early, at the base.",
			"Destroy volunteer potatoes. They are a common source."
		]
	}),
	disease({
		id: "tomato-leaf-mold",
		datasetLabel: "Tomato___Leaf_Mold",
		crop: "tomato",
		name: "Tomato leaf mold",
		healthy: false,
		summary: "Pale yellow patches on top and olive-gray fuzzy mold underneath. Common in greenhouses and tight tunnels.",
		profile: profile(.58, .16, .04, .01, .08, .01, .01, .11, .52, .3),
		primary: "yellow",
		bias: 0,
		actions: [
			"Strip infected leaves and open doors or sides so the air dries.",
			"Use a fungicide labeled for tomato leaf mold if the tunnel stays humid.",
			"Check the underside. The olive fuzz is the clue."
		],
		prevention: [
			"Ventilate. Leaf mold needs long wet leaves.",
			"Space plants and sucker them so the row is not a wall of foliage.",
			"Resistant varieties help in tunnels."
		]
	}),
	disease({
		id: "tomato-septoria",
		datasetLabel: "Tomato___Septoria_leaf_spot",
		crop: "tomato",
		name: "Tomato Septoria leaf spot",
		healthy: false,
		summary: "Many small round spots with dark edges and pale centers, starting on the bottom leaves.",
		profile: profile(.7, .09, .09, .03, .02, .01, .01, .05, .93, .16),
		primary: "brown",
		bias: 0,
		actions: [
			"Remove the lower spotted leaves as soon as you see the tiny pale-centered dots.",
			"Mulch so soil cannot splash up.",
			"A fungicide labeled for Septoria helps protect the leaves you still need."
		],
		prevention: [
			"Rotate beds and clean stakes.",
			"Water at the base, in the morning.",
			"Do not work among wet plants."
		]
	}),
	disease({
		id: "tomato-spider-mites",
		datasetLabel: "Tomato___Spider_mites Two-spotted_spider_mite",
		crop: "tomato",
		name: "Tomato spider mites",
		healthy: false,
		summary: "Fine pale stippling that turns the leaf bronze or dusty. Not a fungus — tiny mites, worse in hot dry weather. Webbing means they are already many.",
		profile: profile(.66, .1, .02, .01, .05, .01, .01, .14, .8, .22),
		primary: "pale",
		bias: 0,
		actions: [
			"Spray the undersides hard with water to knock mites off.",
			"If they come back, use insecticidal soap or a miticide labeled for tomato. A fungicide will not stop them.",
			"Isolate the worst plants so mites do not walk across the row."
		],
		prevention: [
			"Do not let plants wilt hard. Drought-stressed leaves fill with mites.",
			"Keep dust down on paths.",
			"Check undersides weekly in hot weather."
		]
	}),
	disease({
		id: "tomato-target-spot",
		datasetLabel: "Tomato___Target_Spot",
		crop: "tomato",
		name: "Tomato target spot",
		healthy: false,
		summary: "Brown spots with concentric rings, similar to early blight, often with a yellow halo and shot-holes later.",
		profile: profile(.66, .05, .16, .08, .01, .01, .01, .02, .55, .28),
		primary: "brown",
		bias: 0,
		actions: [
			"Remove spotted leaves and old debris under the plants.",
			"Stake plants and improve airflow.",
			"Use a fungicide labeled for target spot, and rotate the product group if you spray more than once."
		],
		prevention: [
			"Avoid overhead irrigation.",
			"Rotate away from tomato for a season.",
			"Start with vigorous transplants, not ones already spotted in the tray."
		]
	}),
	disease({
		id: "tomato-yellow-leaf-curl",
		datasetLabel: "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
		crop: "tomato",
		name: "Tomato yellow leaf curl",
		healthy: false,
		summary: "Leaves curl upward, turn yellow at the edges, and the plant stays small. A virus spread by whiteflies. Sprays do not cure it.",
		profile: profile(.44, .32, .03, .01, .02, .01, .02, .15, .36, .46),
		primary: "yellow",
		bias: 1,
		actions: [
			"Pull up badly curled plants and bag them. There is no cure in the plant.",
			"Control whiteflies on the plants you keep, or they will infect the next flush.",
			"Do not take cuttings from a curled plant."
		],
		prevention: [
			"Look for TYLCV resistance on the seed packet.",
			"Use a yellow sticky card so you notice whiteflies early.",
			"Keep weeds down. They shelter whiteflies."
		]
	}),
	disease({
		id: "tomato-mosaic",
		datasetLabel: "Tomato___Tomato_mosaic_virus",
		crop: "tomato",
		name: "Tomato mosaic virus",
		healthy: false,
		summary: "Mottled light and dark green, sometimes with twisted leaves. It spreads on hands, tools, and tobacco. No spray cures it.",
		profile: profile(.52, .22, .02, .01, .03, .01, .02, .17, .72, .36),
		primary: "yellow",
		bias: 0,
		actions: [
			"Remove mottled plants. Bag them. Do not compost them.",
			"Wash hands and tools with soapy water before you touch a healthy plant.",
			"If you use tobacco, wash well before fieldwork. The related tobacco mosaic virus travels that way."
		],
		prevention: [
			"Buy seed that was tested or treated for mosaic.",
			"Do not handle seedlings after handling tobacco.",
			"Rogue the first mottled plant. One plant can infect the row."
		]
	}),
	healthy("tomato", "tomato-healthy", "Tomato___healthy", "tomato")
];
var CLASS_COUNT = DISEASES.length;
function cropLabel(id) {
	return CROPS.find((crop) => crop.id === id)?.label ?? id;
}
function severityFor(entry, lesionRatio) {
	if (entry.healthy) return "Low";
	return [
		"Low",
		"Medium",
		"High"
	][Math.max(0, Math.min(2, (lesionRatio < .12 ? 0 : lesionRatio < .3 ? 1 : 2) + entry.bias))];
}
function severityCopy(level, healthyLeaf) {
	if (healthyLeaf) return "Leaf tissue looks mostly clean.";
	if (level === "Low") return "Only a small part of the leaf is affected.";
	if (level === "Medium") return "Symptoms cover a noticeable share of the leaf.";
	return "A large share of the leaf is affected. Act soon.";
}
function blit(context, raster, x, y, width, height) {
	const canvas = document.createElement("canvas");
	canvas.width = raster.width;
	canvas.height = raster.height;
	const source = canvas.getContext("2d");
	if (!source) return;
	source.putImageData(new ImageData(new Uint8ClampedArray(raster.data), raster.width, raster.height), 0, 0);
	context.drawImage(canvas, x, y, width, height);
}
async function downloadReport(input) {
	const { analysis, original, label } = input;
	const top = analysis.ranked[0];
	const width = 900;
	const height = 1560;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext("2d");
	if (!context) throw new Error("Could not build the report image.");
	context.fillStyle = "#f3efe6";
	context.fillRect(0, 0, width, height);
	context.fillStyle = "#1e6b42";
	context.fillRect(0, 0, width, 108);
	context.fillStyle = "#f4faf6";
	context.font = "600 28px Georgia, serif";
	context.fillText("Fieldleaf scan report", 40, 48);
	context.font = "16px Outfit, sans-serif";
	context.fillText("Smart Agriculture - Plant Disease Detection", 40, 78);
	context.fillStyle = "#1a2118";
	context.font = "14px Outfit, sans-serif";
	const when = (/* @__PURE__ */ new Date()).toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
	context.fillText(`${label}  ·  ${when}`, 40, 146);
	[
		{
			raster: original,
			caption: "Original"
		},
		{
			raster: analysis.segmented,
			caption: "Segmented leaf"
		},
		{
			raster: analysis.lesions,
			caption: "Lesion map"
		}
	].forEach((frame, index) => {
		const x = 40 + index * 280;
		context.fillStyle = "#fffcf6";
		context.fillRect(x, 176, 260, 200);
		blit(context, frame.raster, x + 10, 186, 240, 160);
		context.fillStyle = "#5c675e";
		context.font = "14px Outfit, sans-serif";
		context.fillText(frame.caption, x, 400);
	});
	let y = 450;
	if (!analysis.leafFound || !top) {
		context.fillStyle = "#1a2118";
		context.font = "600 28px Georgia, serif";
		context.fillText("No leaf found", 40, y);
		wrap(context, analysis.observation, 40, y + 28, 820, 22, "16px Outfit, sans-serif", "#1a2118");
	} else {
		context.fillStyle = "#5c675e";
		context.font = "14px Outfit, sans-serif";
		context.fillText(cropLabel(top.disease.crop).toUpperCase(), 40, y);
		context.fillStyle = "#1a2118";
		context.font = "600 36px Georgia, serif";
		context.fillText(top.disease.name, 40, y + 40);
		context.font = "16px Outfit, sans-serif";
		context.fillStyle = "#1e6b42";
		const confidence = `${Math.round(top.confidence * 100)}% confidence`;
		const severity = analysis.severity ? `${analysis.severity} severity` : "";
		context.fillText(`${confidence}   ·   ${severity}`, 40, y + 72);
		context.fillStyle = "#1a2118";
		y = wrap(context, analysis.observation, 40, y + 104, 820, 24, "16px Outfit, sans-serif", "#1a2118");
		y = wrap(context, top.disease.summary, 40, y + 8, 820, 24, "16px Outfit, sans-serif", "#1a2118");
		y += 28;
		context.font = "600 18px Georgia, serif";
		context.fillText("What to do", 40, y);
		y += 28;
		context.font = "16px Outfit, sans-serif";
		for (const action of top.disease.actions) {
			y = wrap(context, `•  ${action}`, 40, y, 820, 24, "16px Outfit, sans-serif", "#1a2118");
			y += 6;
		}
		y += 16;
		context.font = "600 18px Georgia, serif";
		context.fillText("Before it comes back", 40, y);
		y += 28;
		for (const tip of top.disease.prevention) {
			y = wrap(context, `•  ${tip}`, 40, y, 820, 24, "16px Outfit, sans-serif", "#1a2118");
			y += 6;
		}
		if (analysis.severity) {
			y += 8;
			y = wrap(context, severityCopy(analysis.severity, top.disease.healthy), 40, y, 820, 22, "15px Outfit, sans-serif", "#5c675e");
		}
	}
	wrap(context, "Decision support only. Confirm with a local extension officer before you spray or remove plants. Classes follow the 38 labels in the New Plant Diseases Dataset.", 40, 1460, 820, 20, "13px Outfit, sans-serif", "#5c675e");
	const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
	if (!blob) throw new Error("Could not save the report.");
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = "fieldleaf-report.png";
	link.click();
	URL.revokeObjectURL(url);
}
function wrap(context, text, x, y, maxWidth, lineHeight, font, color) {
	context.font = font;
	context.fillStyle = color;
	const words = text.split(" ");
	let line = "";
	let cursor = y;
	for (const word of words) {
		const trial = line ? `${line} ${word}` : word;
		if (context.measureText(trial).width > maxWidth && line) {
			context.fillText(line, x, cursor);
			line = word;
			cursor += lineHeight;
		} else line = trial;
	}
	if (line) {
		context.fillText(line, x, cursor);
		cursor += lineHeight;
	}
	return cursor;
}
var SAMPLES = [
	{
		id: "tomato-healthy",
		title: "Healthy tomato",
		expect: "Healthy tomato",
		crop: "tomato",
		diseaseId: "tomato-healthy"
	},
	{
		id: "tomato-early",
		title: "Tomato early blight",
		expect: "Brown target spots",
		crop: "tomato",
		diseaseId: "tomato-early-blight"
	},
	{
		id: "tomato-late",
		title: "Tomato late blight",
		expect: "Dark blotches",
		crop: "tomato",
		diseaseId: "tomato-late-blight"
	},
	{
		id: "squash-mildew",
		title: "Squash powdery mildew",
		expect: "White film",
		crop: "squash",
		diseaseId: "squash-powdery-mildew"
	},
	{
		id: "corn-rust",
		title: "Corn common rust",
		expect: "Orange pustules",
		crop: "corn",
		diseaseId: "corn-common-rust"
	},
	{
		id: "tomato-curl",
		title: "Yellow leaf curl",
		expect: "Yellow, curled",
		crop: "tomato",
		diseaseId: "tomato-yellow-leaf-curl"
	}
];
function hash(x, y) {
	const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
function insideLeaf(nx, ny, curl) {
	const bulge = Math.sin((ny + 1) / 2 * Math.PI);
	let half = .52 * Math.pow(Math.max(0, bulge), .7);
	half *= .97 + .03 * Math.sin(ny * 46);
	const shift = curl * ny * .28;
	return Math.abs(nx - shift) <= half && ny > -.96 && ny < .9 || Math.abs(nx) <= .035 && ny >= .78 && ny <= 1;
}
function setPixel(data, index, r, g, b) {
	data[index] = Math.max(0, Math.min(255, r));
	data[index + 1] = Math.max(0, Math.min(255, g));
	data[index + 2] = Math.max(0, Math.min(255, b));
	data[index + 3] = 255;
}
function paintDisease(id, nx, ny, base) {
	if (id === "tomato-early") for (const [sx, sy, rad] of [
		[
			-.14,
			-.2,
			.1
		],
		[
			.16,
			.04,
			.09
		],
		[
			-.02,
			.26,
			.11
		],
		[
			.2,
			-.28,
			.08
		],
		[
			-.22,
			.06,
			.085
		],
		[
			.04,
			-.04,
			.07
		],
		[
			.18,
			.24,
			.09
		],
		[
			-.16,
			-.4,
			.07
		],
		[
			0,
			.42,
			.075
		]
	]) {
		const dist = Math.hypot(nx - sx, ny - sy);
		if (dist < rad * 1.22 && dist >= rad) return [
			198,
			176,
			64
		];
		if (dist < rad) return Math.sin(dist * 90) > 0 ? [
			120,
			70,
			36
		] : [
			74,
			44,
			28
		];
	}
	if (id === "tomato-late") for (const [sx, sy, rx, ry] of [
		[
			0,
			.02,
			.36,
			.3
		],
		[
			.14,
			.28,
			.22,
			.24
		],
		[
			-.2,
			-.22,
			.2,
			.18
		]
	]) {
		const dist = Math.hypot((nx - sx) / rx, (ny - sy) / ry);
		if (dist < 1) {
			if (dist < .58) return [
				30,
				24,
				20
			];
			if (dist < .82) return [
				72,
				42,
				28
			];
			return [
				118,
				74,
				42
			];
		}
	}
	if (id === "squash-mildew") {
		for (const [sx, sy, rad] of [
			[
				-.08,
				-.12,
				.16
			],
			[
				.14,
				.08,
				.13
			],
			[
				-.12,
				.22,
				.11
			],
			[
				.06,
				-.32,
				.09
			],
			[
				.18,
				.28,
				.08
			]
		]) if (Math.hypot(nx - sx, ny - sy) < rad) return [
			232,
			234,
			226
		];
	}
	if (id === "corn-rust") for (let row = -4; row <= 4; row++) for (let col = -2; col <= 2; col++) {
		if ((row + col) % 2 !== 0) continue;
		const sx = col * .15;
		const sy = row * .11;
		if (Math.hypot(nx - sx, ny - sy) < .05) return [
			214,
			118,
			34
		];
	}
	if (id === "tomato-curl") {
		const wash = .55 + .25 * Math.sin(nx * 8 + ny * 3);
		return [
			base[0] * (1 - wash) + 206 * wash,
			base[1] * (1 - wash) + 188 * wash,
			base[2] * (1 - wash) + 72 * wash
		];
	}
	return base;
}
function renderSample(id, size = 360) {
	const data = new Uint8ClampedArray(size * size * 4);
	const curl = id === "tomato-curl" ? 1 : 0;
	for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
		const nx = x / (size - 1) * 2 - 1;
		const ny = y / (size - 1) * 2 - 1;
		const index = (y * size + x) * 4;
		const n = hash(x, y);
		if (!insideLeaf(nx, ny, curl)) {
			const bg = 168 + n * 10;
			setPixel(data, index, bg - 6, bg + 2, bg + 12);
			continue;
		}
		let r = 52 + n * 26;
		let g = 118 + n * 34;
		let b = 50 + n * 16;
		if (Math.exp(-Math.abs(nx - curl * ny * .28) * 26) > .45) {
			r -= 12;
			g -= 24;
			b -= 8;
		}
		if (ny > .86 && Math.abs(nx) < .04) {
			r = 78;
			g = 96;
			b = 42;
		}
		const painted = paintDisease(id, nx, ny, [
			r,
			g,
			b
		]);
		setPixel(data, index, painted[0], painted[1], painted[2]);
	}
	return {
		width: size,
		height: size,
		data
	};
}
/**
* On-device leaf pipeline:
* 1. Color segmentation in HSV (plus a hole-fill so mildew and dark lesions stay on the leaf)
* 2. Feature extraction — color histogram, lesion pattern, shape, and in Full mode GLCM + HOG
* 3. Match against the 38 New Plant Diseases Dataset classes
*/
var BG = 0;
var GREEN = 1;
var YELLOW = 2;
var BROWN = 3;
var BLACK = 4;
var WHITE = 5;
var ORANGE = 6;
var RED = 7;
var PALE = 8;
var CLASS_KEY = {
	[GREEN]: "green",
	[YELLOW]: "yellow",
	[BROWN]: "brown",
	[BLACK]: "black",
	[WHITE]: "white",
	[ORANGE]: "orange",
	[RED]: "red",
	[PALE]: "pale"
};
var SYMPTOM_SWATCH = [
	{
		key: "green",
		label: "Healthy tissue",
		rgb: [
			47,
			106,
			69
		]
	},
	{
		key: "yellow",
		label: "Yellowing",
		rgb: [
			206,
			164,
			52
		]
	},
	{
		key: "brown",
		label: "Brown lesions",
		rgb: [
			132,
			84,
			48
		]
	},
	{
		key: "black",
		label: "Dark spots",
		rgb: [
			48,
			40,
			34
		]
	},
	{
		key: "white",
		label: "White film",
		rgb: [
			230,
			230,
			222
		]
	},
	{
		key: "orange",
		label: "Orange pustules",
		rgb: [
			214,
			114,
			42
		]
	},
	{
		key: "red",
		label: "Reddish lesions",
		rgb: [
			158,
			56,
			50
		]
	},
	{
		key: "pale",
		label: "Pale bleach",
		rgb: [
			196,
			188,
			122
		]
	}
];
var SWATCH = Object.fromEntries(SYMPTOM_SWATCH.map((item) => [item.key, item.rgb]));
var STRONG = /* @__PURE__ */ new Set([
	GREEN,
	YELLOW,
	BROWN,
	ORANGE,
	RED
]);
function clamp01(value) {
	return Math.max(0, Math.min(1, value));
}
/** HSV class for one pixel. Strong leaf colors are green, yellow, brown, orange, and red. */
function pixelClass(r, g, b) {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const delta = max - min;
	const value = max / 255;
	const sat = max === 0 ? 0 : delta / max;
	let hue = 0;
	if (delta > 0) {
		if (max === r) hue = (g - b) / delta % 6;
		else if (max === g) hue = (b - r) / delta + 2;
		else hue = (r - g) / delta + 4;
		hue *= 60;
		if (hue < 0) hue += 360;
	}
	if (value <= .15 && max <= 52) return BLACK;
	if (value >= .82 && sat <= .1 && min >= 200) return WHITE;
	if (hue >= 12 && hue <= 42 && sat >= .48 && value >= .5 && r > 160 && g > 80 && r > g + 28) return ORANGE;
	if ((hue <= 16 || hue >= 330) && sat >= .35 && value >= .16 && r > g + 12 && r > b) return RED;
	if (hue >= 6 && hue <= 50 && sat >= .22 && value >= .08 && value < .78 && r + 6 >= g && g + 18 >= b && r - b > 18) return BROWN;
	if (hue >= 36 && hue <= 78 && sat >= .25 && value >= .3 && g + 30 >= r && b + 18 < Math.min(r, g)) return YELLOW;
	if (hue >= 70 && hue <= 170 && sat >= .12 && value >= .1 && g > r && g > b) return GREEN;
	if (hue >= 45 && hue <= 90 && sat >= .12 && sat <= .42 && value >= .55 && r > b + 22 && g + 12 >= r) return PALE;
	return BG;
}
function dilate(mask, width, height, radius) {
	const out = new Uint8Array(mask.length);
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		let on = 0;
		for (let dy = -radius; dy <= radius && !on; dy++) {
			const yy = y + dy;
			if (yy < 0 || yy >= height) continue;
			const row = yy * width;
			for (let dx = -radius; dx <= radius; dx++) {
				const xx = x + dx;
				if (xx < 0 || xx >= width) continue;
				if (mask[row + xx]) {
					on = 1;
					break;
				}
			}
		}
		out[y * width + x] = on;
	}
	return out;
}
function erode(mask, width, height, radius) {
	const out = new Uint8Array(mask.length);
	for (let y = 0; y < height; y++) {
		const row = y * width;
		for (let x = 0; x < width; x++) {
			if (!mask[row + x]) continue;
			let keep = 1;
			for (let dy = -radius; dy <= radius && keep; dy++) {
				const yy = y + dy;
				if (yy < 0 || yy >= height) {
					keep = 0;
					break;
				}
				const rrow = yy * width;
				for (let dx = -radius; dx <= radius; dx++) {
					const xx = x + dx;
					if (xx < 0 || xx >= width || !mask[rrow + xx]) {
						keep = 0;
						break;
					}
				}
			}
			out[row + x] = keep;
		}
	}
	return out;
}
function largestComponent(mask, width, height) {
	const seen = new Uint8Array(mask.length);
	const out = new Uint8Array(mask.length);
	const qx = new Int32Array(mask.length);
	const qy = new Int32Array(mask.length);
	let bestCount = 0;
	let bestMark = 0;
	const owner = new Uint16Array(mask.length);
	let mark = 0;
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		const start = y * width + x;
		if (!mask[start] || seen[start]) continue;
		mark += 1;
		let qs = 0;
		let qe = 0;
		qx[qe] = x;
		qy[qe] = y;
		qe += 1;
		seen[start] = 1;
		let count = 0;
		while (qs < qe) {
			const cx = qx[qs];
			const cy = qy[qs];
			qs += 1;
			const id = cy * width + cx;
			owner[id] = mark;
			count += 1;
			if (cx > 0 && mask[id - 1] && !seen[id - 1]) {
				seen[id - 1] = 1;
				qx[qe] = cx - 1;
				qy[qe] = cy;
				qe += 1;
			}
			if (cx + 1 < width && mask[id + 1] && !seen[id + 1]) {
				seen[id + 1] = 1;
				qx[qe] = cx + 1;
				qy[qe] = cy;
				qe += 1;
			}
			if (cy > 0 && mask[id - width] && !seen[id - width]) {
				seen[id - width] = 1;
				qx[qe] = cx;
				qy[qe] = cy - 1;
				qe += 1;
			}
			if (cy + 1 < height && mask[id + width] && !seen[id + width]) {
				seen[id + width] = 1;
				qx[qe] = cx;
				qy[qe] = cy + 1;
				qe += 1;
			}
		}
		if (count > bestCount) {
			bestCount = count;
			bestMark = mark;
		}
	}
	if (bestMark === 0) return out;
	for (let i = 0; i < owner.length; i++) if (owner[i] === bestMark) out[i] = 1;
	return out;
}
/** Pixels that can reach the image border without crossing the leaf barrier. */
function outsideReachable(barrier, width, height) {
	const seen = new Uint8Array(barrier.length);
	const qx = new Int32Array(barrier.length);
	const qy = new Int32Array(barrier.length);
	let qe = 0;
	const push = (x, y) => {
		const id = y * width + x;
		if (seen[id] || barrier[id]) return;
		seen[id] = 1;
		qx[qe] = x;
		qy[qe] = y;
		qe += 1;
	};
	for (let x = 0; x < width; x++) {
		push(x, 0);
		push(x, height - 1);
	}
	for (let y = 0; y < height; y++) {
		push(0, y);
		push(width - 1, y);
	}
	let qs = 0;
	while (qs < qe) {
		const x = qx[qs];
		const y = qy[qs];
		qs += 1;
		if (x > 0) push(x - 1, y);
		if (x + 1 < width) push(x + 1, y);
		if (y > 0) push(x, y - 1);
		if (y + 1 < height) push(x, y + 1);
	}
	return seen;
}
function classifyPixels(raster) {
	const { width, height, data } = raster;
	const classes = new Uint8Array(width * height);
	for (let i = 0, p = 0; i < classes.length; i++, p += 4) classes[i] = pixelClass(data[p], data[p + 1], data[p + 2]);
	return classes;
}
function buildLeaf(raster, classes, mode) {
	const { width, height, data } = raster;
	const strong = new Uint8Array(classes.length);
	for (let i = 0; i < classes.length; i++) if (STRONG.has(classes[i])) strong[i] = 1;
	const radius = mode === "full" ? 2 : 1;
	const barrier = largestComponent(erode(dilate(strong, width, height, radius), width, height, radius), width, height);
	const outside = outsideReachable(barrier, width, height);
	const leaf = new Uint8Array(classes.length);
	let leafCount = 0;
	for (let i = 0; i < classes.length; i++) {
		const insideHole = !barrier[i] && !outside[i];
		if (!barrier[i] && !insideHole) continue;
		if (insideHole && (classes[i] === BG || classes[i] === PALE)) {
			const p = i * 4;
			const r = data[p];
			const g = data[p + 1];
			const b = data[p + 2];
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			if (max <= 52) classes[i] = BLACK;
			else if (min >= 200) classes[i] = WHITE;
			else if (classes[i] === BG) classes[i] = PALE;
		}
		leaf[i] = 1;
		leafCount += 1;
	}
	return {
		classes,
		leaf,
		leafCount
	};
}
function componentCount(mask, width, height) {
	const seen = new Uint8Array(mask.length);
	let count = 0;
	const qx = new Int32Array(mask.length);
	const qy = new Int32Array(mask.length);
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		const start = y * width + x;
		if (!mask[start] || seen[start]) continue;
		count += 1;
		let qs = 0;
		let qe = 0;
		qx[qe] = x;
		qy[qe] = y;
		qe += 1;
		seen[start] = 1;
		while (qs < qe) {
			const cx = qx[qs];
			const cy = qy[qs];
			qs += 1;
			const id = cy * width + cx;
			if (cx > 0 && mask[id - 1] && !seen[id - 1]) {
				seen[id - 1] = 1;
				qx[qe] = cx - 1;
				qy[qe] = cy;
				qe += 1;
			}
			if (cx + 1 < width && mask[id + 1] && !seen[id + 1]) {
				seen[id + 1] = 1;
				qx[qe] = cx + 1;
				qy[qe] = cy;
				qe += 1;
			}
			if (cy > 0 && mask[id - width] && !seen[id - width]) {
				seen[id - width] = 1;
				qx[qe] = cx;
				qy[qe] = cy - 1;
				qe += 1;
			}
			if (cy + 1 < height && mask[id + width] && !seen[id + width]) {
				seen[id + width] = 1;
				qx[qe] = cx;
				qy[qe] = cy + 1;
				qe += 1;
			}
		}
	}
	return count;
}
function textureOf(raster, leaf) {
	const { width, height, data } = raster;
	let minX = width;
	let minY = height;
	let maxX = 0;
	let maxY = 0;
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		if (!leaf[y * width + x]) continue;
		if (x < minX) minX = x;
		if (y < minY) minY = y;
		if (x > maxX) maxX = x;
		if (y > maxY) maxY = y;
	}
	const hog = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0
	];
	if (maxX <= minX || maxY <= minY) return {
		contrast: 0,
		homogeneity: 0,
		edgeDensity: 0,
		hog
	};
	const size = 72;
	const bw = maxX - minX + 1;
	const bh = maxY - minY + 1;
	const gray = /* @__PURE__ */ new Float32Array(5184);
	const keep = /* @__PURE__ */ new Uint8Array(5184);
	for (let y = 0; y < size; y++) {
		const sy = Math.min(height - 1, minY + Math.floor((y + .5) * bh / size));
		for (let x = 0; x < size; x++) {
			const sx = Math.min(width - 1, minX + Math.floor((x + .5) * bw / size));
			const id = sy * width + sx;
			const p = id * 4;
			gray[y * size + x] = data[p] * .299 + data[p + 1] * .587 + data[p + 2] * .114;
			keep[y * size + x] = leaf[id];
		}
	}
	const bins = 8;
	const glcm = /* @__PURE__ */ new Float64Array(64);
	let pairs = 0;
	for (let y = 0; y < size; y++) for (let x = 0; x < 71; x++) {
		const id = y * size + x;
		if (!keep[id] || !keep[id + 1]) continue;
		const a = Math.min(7, gray[id] / 256 * bins) | 0;
		const b = Math.min(7, gray[id + 1] / 256 * bins) | 0;
		glcm[a * bins + b] += 1;
		pairs += 1;
	}
	let contrast = 0;
	let homogeneity = 0;
	if (pairs > 0) {
		for (let a = 0; a < bins; a++) for (let b = 0; b < bins; b++) {
			const prob = glcm[a * bins + b] / pairs;
			const diff = a - b;
			contrast += diff * diff * prob;
			homogeneity += prob / (1 + diff * diff);
		}
		contrast /= 49;
	}
	let magSum = 0;
	let magCount = 0;
	for (let y = 1; y < 71; y++) for (let x = 1; x < 71; x++) {
		const id = y * size + x;
		if (!keep[id]) continue;
		const gx = -gray[id - size - 1] + gray[id - size + 1] - 2 * gray[id - 1] + 2 * gray[id + 1] - gray[id + size - 1] + gray[id + size + 1];
		const gy = -gray[id - size - 1] - 2 * gray[id - size] - gray[id - size + 1] + gray[id + size - 1] + 2 * gray[id + size] + gray[id + size + 1];
		const mag = Math.hypot(gx, gy);
		magSum += mag;
		magCount += 1;
		let angle = Math.atan2(gy, gx);
		if (angle < 0) angle += Math.PI;
		const bin = Math.min(7, Math.floor(angle / Math.PI * 8));
		hog[bin] += mag;
	}
	const hogSum = hog.reduce((sum, value) => sum + value, 0) || 1;
	return {
		contrast: clamp01(contrast),
		homogeneity: clamp01(homogeneity),
		edgeDensity: magCount ? clamp01(magSum / magCount / 180) : 0,
		hog: hog.map((value) => value / hogSum)
	};
}
function paintOutputs(raster, classes, leaf) {
	const { width, height, data } = raster;
	const segmented = new Uint8ClampedArray(data.length);
	const lesions = new Uint8ClampedArray(data.length);
	for (let i = 0, p = 0; i < leaf.length; i++, p += 4) {
		const bg = ((i % width >> 4 ^ i / width >> 4) & 1) === 0 ? 214 : 232;
		if (!leaf[i]) {
			segmented[p] = bg;
			segmented[p + 1] = bg;
			segmented[p + 2] = bg - 4;
			lesions[p] = bg;
			lesions[p + 1] = bg;
			lesions[p + 2] = bg - 4;
		} else {
			segmented[p] = data[p];
			segmented[p + 1] = data[p + 1];
			segmented[p + 2] = data[p + 2];
			const rgb = SWATCH[CLASS_KEY[classes[i]] ?? "pale"];
			lesions[p] = rgb[0];
			lesions[p + 1] = rgb[1];
			lesions[p + 2] = rgb[2];
		}
		segmented[p + 3] = 255;
		lesions[p + 3] = 255;
	}
	return {
		segmented: {
			width,
			height,
			data: segmented
		},
		lesions: {
			width,
			height,
			data: lesions
		}
	};
}
function emptyFeatures() {
	return {
		leafRatio: 0,
		lesionRatio: 0,
		colors: {
			green: 0,
			yellow: 0,
			brown: 0,
			black: 0,
			white: 0,
			orange: 0,
			red: 0,
			pale: 0
		},
		spotiness: 0,
		contrast: 0,
		homogeneity: 0,
		edgeDensity: 0,
		circularity: 0,
		aspect: 1,
		hueHist: new Array(12).fill(0),
		hog: [],
		dominant: "green"
	};
}
var COLOR_PHRASE = {
	green: "even green tissue",
	yellow: "yellowing",
	brown: "brown patches",
	black: "dark dead spots",
	white: "a white powdery film",
	orange: "orange pustules",
	red: "reddish lesions",
	pale: "pale stippling"
};
function observationFor(features) {
	const pct = Math.round(features.lesionRatio * 100);
	if (pct < 6) return "The leaf surface is mostly even green, with little visible spotting.";
	const pattern = features.spotiness > .68 ? "many small spots" : features.spotiness > .42 ? "a mix of spots and patches" : "larger blotches";
	return `About ${pct}% of the leaf shows ${COLOR_PHRASE[features.dominant]}. The pattern reads as ${pattern}.`;
}
function measure(raster, maps, mode) {
	const { width, height, data } = raster;
	const { classes, leaf, leafCount } = maps;
	const painted = paintOutputs(raster, classes, leaf);
	const features = emptyFeatures();
	features.leafRatio = leafCount / (width * height);
	if (!(leafCount > 500 && features.leafRatio >= .06)) return {
		features,
		...painted,
		leafFound: false
	};
	const counts = {
		green: 0,
		yellow: 0,
		brown: 0,
		black: 0,
		white: 0,
		orange: 0,
		red: 0,
		pale: 0
	};
	const hueHist = new Array(12).fill(0);
	let minX = width;
	let minY = height;
	let maxX = 0;
	let maxY = 0;
	let perim = 0;
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		const id = y * width + x;
		if (!leaf[id]) continue;
		const key = CLASS_KEY[classes[id]] ?? "pale";
		counts[key] += 1;
		if (x < minX) minX = x;
		if (y < minY) minY = y;
		if (x > maxX) maxX = x;
		if (y > maxY) maxY = y;
		if (x === 0 || y === 0 || x === width - 1 || y === height - 1 || !leaf[id - 1] || !leaf[id + 1] || !leaf[id - width] || !leaf[id + width]) perim += 1;
		const p = id * 4;
		const r = data[p] / 255;
		const g = data[p + 1] / 255;
		const b = data[p + 2] / 255;
		const max = Math.max(r, g, b);
		const delta = max - Math.min(r, g, b);
		let hue = 0;
		if (delta > .001) {
			if (max === r) hue = (g - b) / delta % 6;
			else if (max === g) hue = (b - r) / delta + 2;
			else hue = (r - g) / delta + 4;
			hue *= 60;
			if (hue < 0) hue += 360;
		}
		hueHist[Math.min(11, Math.floor(hue / 30))] += 1;
	}
	for (const key of Object.keys(counts)) features.colors[key] = counts[key] / leafCount;
	const hueSum = hueHist.reduce((sum, value) => sum + value, 0) || 1;
	features.hueHist = hueHist.map((value) => value / hueSum);
	features.lesionRatio = 1 - features.colors.green;
	const lesion = new Uint8Array(leaf.length);
	for (let i = 0; i < leaf.length; i++) if (leaf[i] && classes[i] !== GREEN) lesion[i] = 1;
	const cell = 28;
	let partial = 0;
	let blotch = 0;
	let clean = 0;
	for (let y = 0; y < height; y += cell) for (let x = 0; x < width; x += cell) {
		let leafCells = 0;
		let lesionCells = 0;
		for (let yy = y; yy < Math.min(height, y + cell); yy++) for (let xx = x; xx < Math.min(width, x + cell); xx++) {
			const id = yy * width + xx;
			if (!leaf[id]) continue;
			leafCells += 1;
			if (lesion[id]) lesionCells += 1;
		}
		if (leafCells < 56) continue;
		const frac = lesionCells / leafCells;
		if (frac >= .8) blotch += 1;
		else if (frac >= .12) partial += 1;
		else clean += 1;
	}
	const blobs = componentCount(lesion, width, height);
	const partialRatio = partial + blotch > 0 ? partial / (partial + blotch) : 0;
	const blobScore = clamp01(blobs / 14);
	features.spotiness = features.lesionRatio < .05 ? .18 : clamp01(partialRatio * .62 + blobScore * .38);
	features.aspect = Math.max(1, maxX - minX + 1) / Math.max(1, maxY - minY + 1);
	features.circularity = perim > 0 ? clamp01(4 * Math.PI * leafCount / (perim * perim) / .85) : 0;
	if (mode === "full") {
		const texture = textureOf(raster, leaf);
		features.contrast = texture.contrast;
		features.homogeneity = texture.homogeneity;
		features.edgeDensity = texture.edgeDensity;
		features.hog = texture.hog;
		features.spotiness = clamp01(features.spotiness * .82 + texture.contrast * .18);
	}
	let dominant = "green";
	let best = 0;
	for (const item of SYMPTOM_SWATCH) {
		if (item.key === "green") continue;
		if (features.colors[item.key] > best) {
			best = features.colors[item.key];
			dominant = item.key;
		}
	}
	if (features.lesionRatio < .06 || best < .04) dominant = "green";
	features.dominant = dominant;
	return {
		features,
		...painted,
		leafFound: true
	};
}
function matchScore(features, entry) {
	const keys = [
		"green",
		"yellow",
		"brown",
		"black",
		"white",
		"orange",
		"red",
		"pale"
	];
	let weighted = 0;
	let weightSum = 0;
	for (const key of keys) {
		const weight = key === entry.primary ? 3 : key === "green" ? 1.5 : 1;
		weighted += weight * Math.abs(features.colors[key] - entry.profile[key]);
		weightSum += weight;
	}
	const colorSim = 1 - Math.min(1, weighted / weightSum);
	const coverage = 1 - clamp01(Math.abs(features.lesionRatio - entry.profile.coverage) / .5);
	const spots = 1 - Math.abs(features.spotiness - entry.profile.spots);
	let score = colorSim * .66 + coverage * .18 + spots * .16;
	if (entry.healthy) {
		const distinctive = features.colors.orange + features.colors.white + features.colors.red + features.colors.black;
		const over = clamp01((features.lesionRatio - .04) / .22);
		score *= .5 + .5 * (1 - over);
		if (distinctive > .035) score *= .62;
		score = score * .72 + features.colors.green * .28;
	} else {
		const gate = clamp01((features.lesionRatio - .025) / .07);
		score *= .4 + .6 * gate;
		const expected = entry.profile[entry.primary];
		const seen = features.colors[entry.primary];
		if (entry.primary !== "green" && expected > .08 && seen < expected * .35) score *= .58;
	}
	return clamp01(score);
}
function applyGuard(scored, features) {
	const list = scored.slice();
	if (list.length === 0) return list;
	const top = list[0];
	if (top.disease.healthy && features.lesionRatio >= .14) {
		const alt = list.findIndex((item) => !item.disease.healthy);
		if (alt > 0 && top.match - list[alt].match < .12) {
			const [item] = list.splice(alt, 1);
			list.unshift(item);
		}
	} else if (!top.disease.healthy && features.lesionRatio < .07) {
		const alt = list.findIndex((item) => item.disease.healthy);
		if (alt > 0 && list[alt].match + .05 >= top.match) {
			const [item] = list.splice(alt, 1);
			list.unshift(item);
		}
	}
	return list;
}
function diagnose(measured, crop, mode) {
	if (!measured.leafFound) return {
		leafFound: false,
		features: measured.features,
		segmented: measured.segmented,
		lesions: measured.lesions,
		ranked: [],
		observation: "No clear leaf was found. Use a closer photo of one leaf on a plain background.",
		severity: null,
		note: null,
		mode,
		considered: 0
	};
	const pool = DISEASES.filter((entry) => crop === "auto" || entry.crop === crop);
	const guarded = applyGuard(pool.map((entry) => ({
		disease: entry,
		match: matchScore(measured.features, entry)
	})).sort((a, b) => b.match - a.match), measured.features);
	const top = guarded[0];
	const second = guarded[1];
	const margin = second ? top.match - second.match : 0;
	const separation = second ? Math.min(.12, Math.max(0, margin) * 1.15) : Math.min(.08, Math.max(0, top.match - .7) * .45);
	const confidence = clamp01(Math.min(.94, .5 + (top.match - .58) * .62 + separation));
	const ranked = guarded.slice(0, 3).map((item, index) => ({
		disease: item.disease,
		match: item.match,
		confidence: index === 0 ? confidence : confidence * (item.match / (top.match || 1))
	}));
	let note = null;
	if (crop !== "auto" && pool.length === 1 && pool[0].healthy && measured.features.lesionRatio > .12) note = `${cropLabel(crop)} only has a healthy class in this ${CLASS_COUNT}-class set, but this leaf shows symptoms. Try Auto, and ask a local advisor before you spray.`;
	else if (crop !== "auto" && pool.every((entry) => !entry.healthy) && measured.features.lesionRatio < .08) note = `${cropLabel(crop)} has no healthy class in this dataset. A weak match often means the leaf is fine — confirm before you treat.`;
	return {
		leafFound: true,
		features: measured.features,
		segmented: measured.segmented,
		lesions: measured.lesions,
		ranked,
		observation: observationFor(measured.features),
		severity: severityFor(top.disease, measured.features.lesionRatio),
		note,
		mode,
		considered: pool.length
	};
}
function analyze(raster, options) {
	return diagnose(measure(raster, buildLeaf(raster, classifyPixels(raster), options.mode), options.mode), options.crop, options.mode);
}
function yieldFrame() {
	return new Promise((resolve) => setTimeout(resolve, 16));
}
async function analyzeAsync(raster, options, onProgress) {
	onProgress(12, "Color segmentation");
	await yieldFrame();
	const classes = classifyPixels(raster);
	onProgress(40, "Color segmentation");
	await yieldFrame();
	const maps = buildLeaf(raster, classes, options.mode);
	onProgress(64, options.mode === "full" ? "Feature extraction — color, GLCM, HOG" : "Feature extraction — color and shape");
	await yieldFrame();
	const measured = measure(raster, maps, options.mode);
	onProgress(86, "Classification");
	await yieldFrame();
	const result = diagnose(measured, options.crop, options.mode);
	onProgress(100, "Done");
	return result;
}
async function fileToRaster(file) {
	if (!file.type.startsWith("image/")) throw new Error("Please upload a photo — JPG, PNG, or WEBP.");
	if (file.size > 12582912) throw new Error("That image is over 12 MB. Try a smaller photo.");
	const url = URL.createObjectURL(file);
	try {
		const image = await new Promise((resolve, reject) => {
			const element = new Image();
			element.onload = () => resolve(element);
			element.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that image. Try a different JPG or PNG."));
			element.src = url;
		});
		if (image.width < 48 || image.height < 48) throw new Error("That image is too small. Use a closer photo of the leaf.");
		const scale = Math.min(1, 480 / Math.max(image.width, image.height));
		const width = Math.max(1, Math.round(image.width * scale));
		const height = Math.max(1, Math.round(image.height * scale));
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const context = canvas.getContext("2d", { willReadFrequently: true });
		if (!context) throw new Error("This browser could not start image processing.");
		context.drawImage(image, 0, 0, width, height);
		return {
			width,
			height,
			data: context.getImageData(0, 0, width, height).data
		};
	} finally {
		URL.revokeObjectURL(url);
	}
}
var HUE_LABELS = [
	"0",
	"30",
	"60",
	"90",
	"120",
	"150",
	"180",
	"210",
	"240",
	"270",
	"300",
	"330"
];
function initialPack() {
	const raster = renderSample("tomato-early", 400);
	const mode = "full";
	const crop = "tomato";
	return {
		raster,
		mode,
		crop,
		label: "Sample · Tomato early blight",
		sourceId: "tomato-early",
		analysis: analyze(raster, {
			mode,
			crop
		}),
		error: null
	};
}
function FieldleafApp() {
	const [theme, setTheme] = (0, import_react.useState)("light");
	const [pack, setPack] = (0, import_react.useState)(null);
	const [threshold, setThreshold] = (0, import_react.useState)(60);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [step, setStep] = (0, import_react.useState)("");
	const [dragOver, setDragOver] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const token = (0, import_react.useRef)(0);
	const fileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem("fieldleaf-theme");
		if (stored === "dark" || stored === "light") setTheme(stored);
		else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
	}, [theme]);
	(0, import_react.useEffect)(() => {
		setPack(initialPack());
	}, []);
	function toggleTheme() {
		setTheme((current) => {
			const next = current === "dark" ? "light" : "dark";
			localStorage.setItem("fieldleaf-theme", next);
			return next;
		});
	}
	async function rescan(next) {
		const id = ++token.current;
		setBusy(true);
		setProgress(8);
		setStep("Color segmentation");
		setPack((current) => current ? {
			...current,
			error: null
		} : current);
		try {
			const analysis = await analyzeAsync(next.raster, {
				mode: next.mode,
				crop: next.crop
			}, (value, label) => {
				if (token.current !== id) return;
				setProgress(value);
				setStep(label);
			});
			if (token.current !== id) return;
			setPack({
				...next,
				analysis,
				error: null
			});
		} catch (error) {
			if (token.current !== id) return;
			const message = error instanceof Error ? error.message : "The scan failed. Try another photo.";
			setPack((current) => current ? {
				...current,
				error: message
			} : current);
		} finally {
			if (token.current === id) setBusy(false);
		}
	}
	async function onFile(file) {
		if (!file) return;
		try {
			const raster = await fileToRaster(file);
			if (!pack) return;
			await rescan({
				raster,
				mode: pack.mode,
				crop: pack.crop,
				label: file.name,
				sourceId: "upload"
			});
		} catch (error) {
			const message = error instanceof Error ? error.message : "Could not open that file.";
			setPack((current) => current ? {
				...current,
				error: message
			} : current);
		}
	}
	const top = pack?.analysis.ranked[0];
	const lowConfidence = Boolean(pack?.analysis.leafFound && top && top.confidence * 100 < threshold);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#scanner",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-card focus:px-3 focus:py-2",
				children: "Skip to scanner"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-4 py-3 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-11 shrink-0 items-center justify-center rounded-xl bg-leaf text-on-leaf",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold tracking-wide text-leaf",
									children: "Fieldleaf"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-sm text-muted",
									children: [
										"On-device leaf scan · ",
										CLASS_COUNT,
										" classes"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "hidden items-center gap-1 sm:flex",
								"aria-label": "Page",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
										target: "how",
										children: "How it works"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
										target: "samples",
										children: "Samples"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
										target: "guide",
										children: "Disease guide"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: toggleTheme,
								className: "inline-flex size-11 items-center justify-center rounded-xl border border-line bg-card text-ink",
								"aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
								children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-5" })
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "mt-2 flex gap-1 overflow-x-auto sm:hidden",
						"aria-label": "Page sections",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
								target: "how",
								children: "How it works"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
								target: "samples",
								children: "Samples"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderLink, {
								target: "guide",
								children: "Disease guide"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl text-ink sm:text-5xl",
							children: "Smart Agriculture - Plant Disease Detection"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 max-w-2xl text-base text-muted sm:text-lg",
							children: [
								"Photograph a leaf. Fieldleaf separates it from the background, reads the color and texture of the damage, and matches it to the ",
								CLASS_COUNT,
								" diseases farmers meet most often."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid items-start gap-6 lg:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "scanner",
							className: "scroll-mt-24 lg:col-span-4 lg:sticky lg:top-24",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-line bg-card p-4 sm:p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl",
										children: "Scan a leaf"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "mt-4 block text-sm font-semibold",
										htmlFor: "crop",
										children: "Crop"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										id: "crop",
										className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink",
										value: pack?.crop ?? "tomato",
										disabled: busy || !pack,
										onChange: (event) => {
											if (!pack) return;
											const crop = event.target.value;
											rescan({
												...pack,
												crop
											});
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "auto",
											children: [
												"Auto — all ",
												CLASS_COUNT,
												" classes"
											]
										}), CROPS.map((crop) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: crop.id,
											children: crop.label
										}, crop.id))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted",
										children: "Choosing the crop drops look-alike diseases from other plants."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4",
										role: "radiogroup",
										"aria-label": "Scan mode",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold",
											children: "Mode"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeButton, {
												active: pack?.mode === "fast",
												disabled: busy || !pack,
												onClick: () => pack && void rescan({
													...pack,
													mode: "fast"
												}),
												title: "Fast mode",
												detail: "Color and shape"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeButton, {
												active: pack?.mode !== "fast",
												disabled: busy || !pack,
												onClick: () => pack && void rescan({
													...pack,
													mode: "full"
												}),
												title: "Full pipeline",
												detail: "GLCM + HOG"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mt-4 block text-sm font-semibold",
										htmlFor: "threshold",
										children: [
											"Confidence warning below ",
											threshold,
											"%"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "threshold",
										type: "range",
										min: 40,
										max: 90,
										step: 5,
										value: threshold,
										onChange: (event) => setThreshold(Number(event.target.value)),
										className: "mt-2 w-full accent-leaf"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busy || !pack,
										onClick: () => fileRef.current?.click(),
										onDragOver: (event) => {
											event.preventDefault();
											setDragOver(true);
										},
										onDragLeave: () => setDragOver(false),
										onDrop: (event) => {
											event.preventDefault();
											setDragOver(false);
											onFile(event.dataTransfer.files?.[0]);
										},
										className: "mt-4 flex min-h-36 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-6 text-center " + (dragOver ? "border-leaf bg-leaf-soft" : "border-line bg-paper"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
												className: "size-6 text-leaf",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: "Drop a leaf photo, or browse"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-muted",
												children: "JPG, PNG, or WEBP. It stays on this device."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: fileRef,
										id: "scan-input",
										className: "sr-only",
										type: "file",
										accept: "image/*",
										onChange: (event) => {
											onFile(event.target.files?.[0]);
											event.target.value = "";
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "mt-4 space-y-1 text-sm text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "One leaf, filling most of the frame." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Daylight, without flash glare." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A plain background makes the mask cleaner." })
										]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-6 lg:col-span-8",
							children: [
								busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-line bg-card p-4",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: step
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums text-muted",
											children: [progress, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 h-2 overflow-hidden rounded-full bg-leaf-soft",
										role: "progressbar",
										"aria-valuenow": progress,
										"aria-valuemin": 0,
										"aria-valuemax": 100,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-leaf",
											style: { width: `${progress}%` }
										})
									})]
								}) : null,
								pack?.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "rounded-2xl border border-clay bg-clay-soft p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
											className: "size-5 text-clay",
											"aria-hidden": "true"
										}), "That photo could not be scanned"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm",
										children: pack.error
									})]
								}) : null,
								pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Results, {
									pack,
									lowConfidence,
									threshold,
									busy
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-line bg-card p-5",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: "Preparing a sample leaf…"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: "The first result is a tomato leaf with early blight, so you can see the pipeline before you upload."
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleRow, {
						active: pack?.sourceId ?? "upload",
						disabled: busy || !pack,
						onPick: (sample) => {
							if (!pack) return;
							rescan({
								raster: renderSample(sample.id, 400),
								mode: pack.mode,
								crop: sample.crop,
								label: `Sample · ${sample.title}`,
								sourceId: sample.id
							});
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guide, {
						query,
						onQuery: setQuery
					})
				]
			})
		]
	});
}
function HeaderLink({ target, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => document.getElementById(target)?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		}),
		className: "min-h-11 rounded-xl px-3 text-sm font-semibold text-muted hover:text-ink",
		children
	});
}
function ModeButton({ active, disabled, onClick, title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "radio",
		"aria-checked": active,
		disabled,
		onClick,
		className: "min-h-11 rounded-xl border px-3 py-2 text-left " + (active ? "border-leaf bg-leaf-soft text-ink" : "border-line bg-paper text-muted"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-sm font-semibold text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-xs",
			children: detail
		})]
	});
}
function Results({ pack, lowConfidence, threshold, busy }) {
	const { analysis } = pack;
	const top = analysis.ranked[0];
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [saveError, setSaveError] = (0, import_react.useState)(null);
	async function save() {
		setSaving(true);
		try {
			await downloadReport({
				label: pack.label,
				original: pack.raster,
				analysis
			});
			setSaveError(null);
		} catch (error) {
			setSaveError(error instanceof Error ? error.message : "Could not download the report.");
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-line bg-card p-4 sm:p-5",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold text-leaf",
					children: ["Result · ", pack.label]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-2xl",
					children: "What the scan sees"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					id: "download-report",
					disabled: !analysis.leafFound || busy || saving,
					onClick: () => void save(),
					className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-leaf px-4 font-semibold text-on-leaf disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
						className: "size-4",
						"aria-hidden": "true"
					}), saving ? "Saving…" : "Download report"]
				})]
			}),
			saveError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-3 text-sm text-clay",
				children: saveError
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RasterView, {
						raster: pack.raster,
						label: "Original"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RasterView, {
						raster: analysis.segmented,
						label: "Segmented leaf"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RasterView, {
						raster: analysis.lesions,
						label: "Lesion map"
					})
				]
			}),
			!analysis.leafFound || !top ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "mt-5 rounded-xl border border-clay bg-clay-soft p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: "No leaf found"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm",
					children: analysis.observation
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 border-t border-line pt-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold tracking-wide text-muted",
							children: [
								cropLabel(top.disease.crop).toUpperCase(),
								" · ",
								top.disease.datasetLabel
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex flex-wrap items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								id: "diagnosis-name",
								className: "font-display text-4xl",
								children: top.disease.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-2xl font-semibold tabular-nums text-leaf",
								children: [Math.round(top.confidence * 100), "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeverityPill, {
								level: analysis.severity ?? "Low",
								healthy: top.disease.healthy
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: analysis.severity ? severityCopy(analysis.severity, top.disease.healthy) : ""
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base",
							children: analysis.observation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: top.disease.summary
						})
					]
				}),
				lowConfidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex gap-3 rounded-xl border border-clay bg-clay-soft p-4",
					role: "status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						className: "mt-0.5 size-5 shrink-0 text-clay",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							"Confidence is under your ",
							threshold,
							"% line. Retake the photo in daylight, fill the frame with one leaf, and set the crop if you know it. Do not spray on this scan alone."
						]
					})]
				}) : null,
				analysis.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 rounded-xl bg-leaf-soft px-4 py-3 text-sm",
					children: analysis.note
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-6 font-display text-xl",
					children: "Top 3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 space-y-3",
					children: analysis.ranked.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold",
							children: [
								index + 1,
								". ",
								item.disease.name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-muted",
							children: [Math.round(item.confidence * 100), "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 h-2 overflow-hidden rounded-full bg-leaf-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-leaf",
							style: { width: `${Math.max(4, Math.round(item.confidence * 100))}%` }
						})
					})] }, item.disease.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Advice, {
						title: "What to do",
						items: top.disease.actions
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Advice, {
						title: "Before it comes back",
						items: top.disease.prevention
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturePanel, { analysis })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 text-xs text-muted",
				children: [
					"Compared ",
					analysis.considered || CLASS_COUNT,
					" classes",
					analysis.mode === "full" ? " with the full texture pipeline." : " in fast mode.",
					" Confirm with a local extension officer before you spray or pull a plant."
				]
			})
		]
	});
}
function SeverityPill({ level, healthy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex min-h-8 items-center rounded-full px-3 text-sm font-semibold ${healthy || level === "Low" ? "bg-leaf-soft text-leaf" : level === "Medium" ? "bg-clay-soft text-ink" : "bg-clay text-on-clay"}`,
		children: healthy ? "Low · looks healthy" : `${level} severity`
	});
}
function Advice({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-paper p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-lg",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-2 space-y-2 text-sm",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 text-leaf",
					"aria-hidden": "true",
					children: "•"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
			}, item))
		})]
	});
}
function FeaturePanel({ analysis }) {
	const { features, mode } = analysis;
	const leafPct = Math.round(features.leafRatio * 100);
	const lesionPct = Math.round(features.lesionRatio * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 border-t border-line pt-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, {
					className: "size-5 text-leaf",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl",
					children: "Features used"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Leaf in frame",
						value: `${leafPct}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Symptomatic",
						value: `${lesionPct}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Spot pattern",
						value: features.spotiness.toFixed(2)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Shape",
						value: features.circularity.toFixed(2)
					}),
					mode === "full" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "GLCM contrast",
							value: features.contrast.toFixed(2)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Homogeneity",
							value: features.homogeneity.toFixed(2)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "HOG edges",
							value: features.edgeDensity.toFixed(2)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Aspect",
							value: features.aspect.toFixed(2)
						})
					] }) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-semibold",
					children: "Color on the leaf"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: SYMPTOM_SWATCH.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-3 shrink-0 rounded-sm border border-line",
									style: { backgroundColor: rgbCss(item.rgb) },
									"aria-hidden": "true"
								}), item.label]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums text-muted",
								children: [Math.round(features.colors[item.key] * 100), "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 h-1.5 overflow-hidden rounded-full bg-leaf-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full",
								style: {
									width: `${Math.round(features.colors[item.key] * 100)}%`,
									backgroundColor: rgbCss(item.rgb)
								}
							})
						})]
					}, item.key))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-semibold",
						children: "Hue histogram"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarRow, {
						values: features.hueHist,
						labels: HUE_LABELS,
						tone: "bg-leaf"
					}),
					mode === "full" && features.hog.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-semibold",
							children: "HOG edge directions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarRow, {
							values: features.hog,
							tone: "bg-clay"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "Fast mode skips GLCM texture and HOG edges. Switch to Full pipeline to see them."
					})
				] })]
			})
		]
	});
}
function BarRow({ values, labels, tone }) {
	const max = Math.max(...values, .001);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 flex h-28 items-end gap-1",
		children: values.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full min-w-0 flex-1 flex-col justify-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `w-full rounded-sm ${tone}`,
				style: { height: `${Math.max(6, Math.round(value / max * 100))}%` }
			}), labels ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 truncate text-center text-xs text-muted",
				children: labels[index]
			}) : null]
		}, labels?.[index] ?? index))
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-paper px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-semibold tabular-nums",
			children: value
		})]
	});
}
function rgbCss(rgb) {
	return `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
}
function rasterToPng(raster) {
	const canvas = document.createElement("canvas");
	canvas.width = raster.width;
	canvas.height = raster.height;
	const context = canvas.getContext("2d");
	if (!context) return "";
	context.putImageData(new ImageData(new Uint8ClampedArray(raster.data), raster.width, raster.height), 0, 0);
	return canvas.toDataURL("image/png");
}
function RasterView({ raster, label }) {
	const [src, setSrc] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setSrc(rasterToPng(raster));
	}, [raster]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "min-w-0",
		children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: label,
			className: "h-auto w-full rounded-xl border border-line bg-paper"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "aspect-square w-full rounded-xl border border-line bg-paper",
			role: "img",
			"aria-label": label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "mt-2 text-sm text-muted",
			children: label
		})]
	});
}
function HowItWorks() {
	const steps = [
		{
			title: "Color segmentation",
			body: "The leaf is separated from soil, sky, and hands in HSV color space. Enclosed holes — white mildew, dark dead spots — are filled back onto the leaf."
		},
		{
			title: "Feature extraction",
			body: "A color histogram, lesion coverage, and spot pattern are measured. Full pipeline also computes GLCM texture, HOG edge directions, and the leaf outline."
		},
		{
			title: "Classification",
			body: `Those measurements are matched to the ${CLASS_COUNT} classes of the New Plant Diseases Dataset. You get the top three, a confidence score, and plain-language field advice.`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how",
		className: "scroll-mt-24 mt-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: "How it works"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Nothing is uploaded. The scan runs in your browser, so you can use it at the edge of the field once the page is open."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-5 grid gap-4 md:grid-cols-3",
				children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl border border-line bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-9 items-center justify-center rounded-full bg-leaf text-sm font-semibold text-on-leaf",
							children: index + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-xl",
							children: step.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: step.body
						})
					]
				}, step.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					"Class names follow the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "font-semibold text-leaf underline",
						href: DATASET_URL,
						target: "_blank",
						rel: "noreferrer",
						children: "New Plant Diseases Dataset"
					}),
					". This is a decision aid, not a lab test."
				]
			})
		]
	});
}
function SampleRow({ active, disabled, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "samples",
		className: "scroll-mt-24 mt-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: "Sample leaves"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "These are drawn examples of known symptoms. Open one to run the same pipeline you would on a photo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleCard, {
					sample,
					active: active === sample.id,
					disabled,
					onPick: () => onPick(sample)
				}, sample.id))
			})
		]
	});
}
function SampleCard({ sample, active, disabled, onPick }) {
	const raster = (0, import_react.useMemo)(() => renderSample(sample.id, 220), [sample.id]);
	const [src, setSrc] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setSrc(rasterToPng(raster));
	}, [raster]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled,
		onClick: onPick,
		className: "overflow-hidden rounded-2xl border bg-card text-left disabled:opacity-60 " + (active ? "border-leaf ring-2 ring-leaf" : "border-line"),
		children: [src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			className: "aspect-square w-full"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block aspect-square w-full bg-paper" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block px-3 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm font-semibold",
				children: sample.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted",
				children: sample.expect
			})]
		})]
	});
}
function Guide({ query, onQuery }) {
	const filtered = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return null;
		return DISEASES.filter((entry) => `${entry.name} ${entry.datasetLabel} ${cropLabel(entry.crop)} ${entry.summary}`.toLowerCase().includes(needle));
	}, [query]);
	const grouped = (0, import_react.useMemo)(() => {
		return CROPS.map((crop) => ({
			...crop,
			diseases: DISEASES.filter((entry) => entry.crop === crop.id)
		}));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "guide",
		className: "scroll-mt-24 mt-12 mb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "size-6 text-leaf",
						"aria-hidden": "true"
					}), "Disease guide"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-muted",
					children: [
						"All ",
						CLASS_COUNT,
						" classes, in plain language."
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "mt-4 block text-sm font-semibold",
				htmlFor: "guide-search",
				children: "Search the guide"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "guide-search",
				value: query,
				onChange: (event) => onQuery(event.target.value),
				placeholder: "Try blight, mildew, tomato…",
				className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-ink placeholder:text-muted"
			}),
			filtered ? filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "No class matches that search."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: filtered.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideCard, { entry }) }, entry.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-3",
				children: grouped.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "rounded-2xl border border-line bg-card px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "min-h-11 cursor-pointer list-none font-semibold",
						children: [group.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-2 text-sm font-normal text-muted",
							children: [
								group.diseases.length,
								" ",
								group.diseases.length === 1 ? "class" : "classes"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-3",
						children: group.diseases.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuideCard, { entry }, entry.id))
					})]
				}, group.id))
			})
		]
	});
}
function GuideCard({ entry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl bg-paper p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg",
				children: entry.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: entry.datasetLabel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: entry.summary
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldleafApp, {});
}
//#endregion
export { Home as component };
