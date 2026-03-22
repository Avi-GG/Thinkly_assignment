import { careGuides, plants } from "../data/knowledge.js";

const normalize = (value) => value.toLowerCase();

export const findPlantMatches = (message) => {
  const lowered = normalize(message);
  return plants.filter((plant) =>
    plant.aliases.some((alias) => lowered.includes(alias)),
  );
};

export const findGuideMatches = (message) => {
  const lowered = normalize(message);
  return careGuides.filter((guide) =>
    guide.keywords.some((keyword) => lowered.includes(keyword)),
  );
};

const scorePlant = (plant, message) => {
  const lowered = normalize(message);
  let score = 0;
  plant.aliases.forEach((alias) => {
    if (lowered.includes(alias)) {
      score += 4;
    }
  });
  plant.signs.forEach((sign) => {
    const words = sign.toLowerCase().split(/\W+/).filter(Boolean);
    words.forEach((word) => {
      if (word.length > 4 && lowered.includes(word)) {
        score += 1;
      }
    });
  });
  if (
    lowered.includes("pet") ||
    lowered.includes("cat") ||
    lowered.includes("dog")
  ) {
    score += 1;
  }
  return score;
};

export const buildPlantSummary = (plant) =>
  `${plant.name} does best with ${plant.light} Watering-wise: ${plant.water} Humidity: ${plant.humidity} Pet safety: ${plant.petSafety}`;

export const buildTroubleshooting = (plant) =>
  plant.signs.map((sign) => `- ${sign}`).join("\n");

const selectFallbackPlant = (message) => {
  const ranked = plants
    .map((plant) => ({ plant, score: scorePlant(plant, message) }))
    .sort((a, b) => b.score - a.score);

  return ranked[0].score > 0 ? ranked[0].plant : null;
};

export const getRelevantContext = (message) => {
  const trimmed = message.trim();
  const matchedPlants = findPlantMatches(trimmed);
  const matchedGuides = findGuideMatches(trimmed);
  const inferredPlant =
    matchedPlants[0] || (matchedGuides.length ? selectFallbackPlant(trimmed) : null);

  const selectedPlants = matchedPlants.length
    ? matchedPlants
    : inferredPlant
      ? [inferredPlant]
      : [];

  const plantSections = selectedPlants.slice(0, 2).map(
    (plant) =>
      `${plant.name}\n${buildPlantSummary(plant)}\nCommon signs:\n${buildTroubleshooting(plant)}`,
  );

  const guideSections = matchedGuides
    .slice(0, 2)
    .map((guide) => `${guide.title}\n${guide.advice}`);

  return {
    matchedPlants,
    matchedGuides,
    inferredPlant,
    context: [...plantSections, ...guideSections].join("\n\n"),
  };
};

export const answerQuestion = (message) => {
  const trimmed = message.trim();
  if (!trimmed) {
    return {
      text: "Ask me about yellow leaves, drooping stems, pet-safe options, or a specific plant like monstera, pothos, or snake plant.",
      sources: [],
    };
  }

  const { matchedPlants, matchedGuides, inferredPlant } = getRelevantContext(trimmed);

  if (matchedPlants.length && matchedGuides.length) {
    const plant = matchedPlants[0];
    const guide = matchedGuides[0];
    return {
      text: [
        `${plant.name} plus ${guide.title.toLowerCase()} usually points to a narrow set of causes.`,
        guide.advice,
        `For this plant specifically: ${buildPlantSummary(plant)}`,
        "What I would change first:",
        "- Check soil moisture before the next watering.",
        "- Make sure excess water drains fully from the pot.",
        "- Keep it in bright indirect light while it recovers.",
        "Plant-specific signs to compare against:",
        buildTroubleshooting(plant),
      ].join("\n\n"),
      sources: [plant.name, guide.title],
    };
  }

  if (matchedPlants.length) {
    const plant = matchedPlants[0];
    return {
      text: [
        `${plant.name} care snapshot:`,
        buildPlantSummary(plant),
        "Most useful warning signs:",
        buildTroubleshooting(plant),
      ].join("\n\n"),
      sources: [plant.name],
    };
  }

  if (matchedGuides.length) {
    const guide = matchedGuides[0];
    const plantNote = inferredPlant
      ? `A likely fit based on your wording is ${inferredPlant.name}. For that plant: ${buildPlantSummary(
          inferredPlant,
        )}`
      : "If you tell me the plant name, I can narrow this down much more accurately.";

    return {
      text: `${guide.title}: ${guide.advice}\n\n${plantNote}`,
      sources: [guide.title].concat(inferredPlant ? [inferredPlant.name] : []),
    };
  }

  if (
    /best|recommend|starter|beginner|easy|low maintenance|forgetful|new plant parent/.test(
      normalize(trimmed),
    )
  ) {
    return {
      text: [
        "For an easygoing starter plant, I would shortlist these three:",
        "- Snake Plant: toughest watering tolerance and handles mixed light well.",
        "- ZZ Plant: great if you often forget to water.",
        "- Pothos: fastest visual feedback and easy to propagate.",
        "If pets are around, tell me that first because several common houseplants are toxic when chewed.",
      ].join("\n"),
      sources: ["Snake Plant", "ZZ Plant", "Pothos"],
    };
  }

  if (/pet|cat|dog|toxic|safe/.test(normalize(trimmed))) {
    return {
      text: [
        "From this clinic knowledge base, none of the featured plants are truly pet-safe.",
        "Monstera, pothos, snake plant, ZZ plant, peace lily, and fiddle leaf fig can all cause irritation if chewed.",
        "If you want, ask me for pet-safe alternatives and I can suggest a shortlist to research next.",
      ].join("\n"),
      sources: ["Pet safety notes"],
    };
  }

  return {
    text: [
      "I can help best when the question includes a plant name, a symptom, or both.",
      "Try something like:",
      "- My pothos is drooping even though the soil feels wet.",
      "- Which plant suits low light and inconsistent watering?",
      "- Why does my peace lily keep getting brown tips?",
    ].join("\n"),
    sources: [],
  };
};

