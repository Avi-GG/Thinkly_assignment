export const plants = [
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    aliases: ["monstera", "swiss cheese plant"],
    light: "Bright indirect light. Harsh afternoon sun can scorch the leaves.",
    water:
      "Water when the top 2 inches of soil feel dry. It hates staying soggy.",
    humidity: "Medium to high humidity helps it unfurl larger, healthier leaves.",
    petSafety: "Toxic if chewed by cats or dogs.",
    signs: [
      "Yellowing lower leaves often mean overwatering.",
      "Brown crispy edges usually point to dry air or inconsistent watering.",
      "Small leaves with no splits suggest it needs more light.",
    ],
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    aliases: ["snake plant", "sansevieria", "dracaena trifasciata"],
    light: "Adaptable, but happiest in bright indirect light.",
    water:
      "Let the soil dry almost completely between waterings. Too much water is the main killer.",
    humidity: "Average room humidity is fine.",
    petSafety: "Mildly toxic if chewed by pets.",
    signs: [
      "Soft, mushy leaves usually mean rot from overwatering.",
      "Wrinkled leaves can mean the plant has stayed dry for too long.",
      "Leaning growth often means it wants brighter light.",
    ],
  },
  {
    id: "pothos",
    name: "Pothos",
    aliases: ["pothos", "devil's ivy", "money plant"],
    light: "Medium to bright indirect light. Lower light slows growth.",
    water:
      "Water when the top inch or two of soil is dry. It recovers well from slight neglect.",
    humidity: "Average humidity works, but it grows faster with more moisture in the air.",
    petSafety: "Toxic if chewed by pets.",
    signs: [
      "Yellow leaves and limp vines often mean too much water.",
      "Drooping with dry soil usually means it needs a deep watering.",
      "Long gaps between leaves mean it is stretching for more light.",
    ],
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    aliases: ["zz plant", "zamioculcas"],
    light: "Low to bright indirect light. Avoid strong direct sun.",
    water:
      "Water only after the soil is mostly dry. Its rhizomes store moisture well.",
    humidity: "Normal indoor humidity is enough.",
    petSafety: "Toxic if chewed by pets.",
    signs: [
      "Yellow stems with wet soil point to overwatering.",
      "Curling leaflets can mean the plant is extremely thirsty.",
      "Very slow growth is normal, but deep shade slows it further.",
    ],
  },
  {
    id: "peace-lily",
    name: "Peace Lily",
    aliases: ["peace lily", "spathiphyllum"],
    light: "Bright to medium indirect light. Too little light reduces blooms.",
    water:
      "Keep the soil lightly moist, but not swampy. It droops dramatically when thirsty.",
    humidity: "Prefers medium to high humidity.",
    petSafety: "Toxic if chewed by pets.",
    signs: [
      "Brown tips often come from dry air, minerals in tap water, or fertilizer buildup.",
      "Yellow leaves can mean overwatering or aging foliage.",
      "No blooms usually means it needs brighter filtered light.",
    ],
  },
  {
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    aliases: ["fiddle leaf fig", "ficus lyrata", "fiddle fig"],
    light: "Very bright indirect light with a stable spot near a window.",
    water:
      "Water deeply when the top 2 inches are dry, then let excess drain away.",
    humidity: "Medium humidity is helpful, especially during dry seasons.",
    petSafety: "Toxic if chewed by pets.",
    signs: [
      "Brown spots with yellow halos often signal overwatering.",
      "Crispy brown edges can mean low humidity or underwatering.",
      "Leaf drop often follows sudden location or temperature changes.",
    ],
  },
];

export const careGuides = [
  {
    id: "yellow-leaves",
    keywords: ["yellow", "yellowing", "leaves turning yellow", "leaf yellow"],
    title: "Yellow leaves",
    advice:
      "Yellow leaves most often come from overwatering, weak drainage, or a sudden light drop. Check whether the soil is still damp several days after watering, and make sure the pot drains fully.",
  },
  {
    id: "brown-tips",
    keywords: ["brown", "crispy", "tips", "edges", "burnt"],
    title: "Brown tips or crispy edges",
    advice:
      "Brown edges usually point to dry soil, dry air, mineral-heavy tap water, or fertilizer buildup. Adjust only one variable at a time so you can tell what helps.",
  },
  {
    id: "drooping",
    keywords: ["droop", "drooping", "wilting", "limp", "sad"],
    title: "Drooping leaves",
    advice:
      "Drooping can mean either thirst or root stress from overwatering. Feel the soil first. Dry and light soil suggests thirst; wet and heavy soil suggests the roots are struggling.",
  },
  {
    id: "low-light",
    keywords: ["leggy", "stretching", "small leaves", "leaning", "light"],
    title: "Low-light stress",
    advice:
      "When a plant stretches, leans, or makes tiny leaves, it is often asking for brighter indirect light. Move it gradually closer to a bright window rather than shocking it with direct sun.",
  },
  {
    id: "pests",
    keywords: ["bugs", "mites", "gnats", "thrips", "pests", "sticky"],
    title: "Common indoor pests",
    advice:
      "Isolate the plant, inspect the undersides of leaves, and wipe the foliage before treating. Repeating treatment matters more than doing one heavy spray.",
  },
];

export const promptIdeas = [
  "My monstera has yellow leaves and brown edges. What should I fix first?",
  "Which plant here is safest for low light and a forgetful watering schedule?",
  "How do I tell thirst from overwatering in a peace lily?",
  "Suggest a weekly care routine for a pothos in a small apartment.",
];
