import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_API_KEY;
let genAI = null;

if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
  console.log("✅ Google AI Enabled");
} else {
  console.log("⚠️ No Google API Key found. Using fallback classifier.");
}

// Map rarity string to proper casing for globalRarity enum
function mapRarity(rarity) {
  const rarityMap = {
    'common': 'Common',
    'uncommon': 'Uncommon',
    'rare': 'Rare',
    'epic': 'Epic',
    'legendary': 'Legendary'
  };
  return rarityMap[rarity.toLowerCase()] || 'Common';
}

// Map difficulty string to numeric score (1-5)
function mapDifficultyToScore(difficulty) {
  const difficultyMap = {
    'easy': 2,
    'medium': 3,
    'hard': 4,
    'very hard': 5,
    'trivial': 1
  };
  return difficultyMap[difficulty.toLowerCase()] || 3;
}

// ⭐ Enhanced fallback classifier using keyword analysis
function fallbackClassifier(text) {
  const lowerText = text.toLowerCase();

  // Category detection based on keywords
  const categoryKeywords = {
    'Academic': ['graduated', 'degree', 'university', 'school', 'exam', 'gpa', 'thesis', 'research', 'study', 'certificate', 'course', 'learned', 'scholarship'],
    'Athletic': ['marathon', 'gym', 'workout', 'sport', 'run', 'swim', 'bike', 'fitness', 'weight', 'muscle', 'competition', 'race', 'medal', 'championship', 'olympic'],
    'Creative': ['art', 'music', 'paint', 'draw', 'write', 'novel', 'song', 'compose', 'design', 'photo', 'film', 'craft', 'create', 'publish', 'gallery'],
    'Professional': ['job', 'promotion', 'salary', 'career', 'hired', 'company', 'business', 'startup', 'entrepreneur', 'client', 'project', 'manager', 'lead', 'ceo', 'founded'],
    'Technical': ['code', 'program', 'app', 'website', 'software', 'build', 'develop', 'deploy', 'github', 'hackathon', 'algorithm', 'database', 'api', 'server', 'ai', 'machine learning'],
    'Social': ['volunteer', 'charity', 'community', 'help', 'donate', 'mentor', 'teach', 'friend', 'family', 'relationship', 'network', 'event', 'organized']
  };

  let category = 'Personal';
  let maxMatches = 0;

  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    const matches = keywords.filter(kw => lowerText.includes(kw)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      category = cat;
    }
  }

  // Rarity detection based on impressive keywords
  const legendaryKeywords = ['first', 'world', 'national', 'international', 'champion', 'record', 'million', 'founder', 'ceo', 'phd', 'olympic', 'patent'];
  const epicKeywords = ['won', 'award', 'published', 'graduated', 'promoted', 'launched', 'started', 'built', 'created', '100k', 'marathon'];
  const rareKeywords = ['completed', 'finished', 'achieved', 'passed', 'certified', 'hired', 'learned', 'mastered'];
  const uncommonKeywords = ['started', 'began', 'tried', 'joined', 'attended', 'participated'];

  let rarity = 'Common';
  let difficulty = 2;

  if (legendaryKeywords.some(kw => lowerText.includes(kw))) {
    rarity = 'Legendary';
    difficulty = 5;
  } else if (epicKeywords.some(kw => lowerText.includes(kw))) {
    rarity = 'Epic';
    difficulty = 4;
  } else if (rareKeywords.some(kw => lowerText.includes(kw))) {
    rarity = 'Rare';
    difficulty = 3;
  } else if (uncommonKeywords.some(kw => lowerText.includes(kw))) {
    rarity = 'Uncommon';
    difficulty = 2;
  }

  // Boost rarity if text is detailed (longer achievements = more impressive)
  const length = text.length;
  if (length > 100 && rarity === 'Common') {
    rarity = 'Uncommon';
    difficulty = 2;
  } else if (length > 150 && (rarity === 'Common' || rarity === 'Uncommon')) {
    rarity = 'Rare';
    difficulty = 3;
  }

  // Clean and normalize the achievement text
  const normalized = text.trim()
    .replace(/\s+/g, ' ')
    .replace(/^i\s+/i, 'I ')
    .split(' ')
    .map((word, i) => i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word)
    .join(' ');

  return {
    normalized_achievement: normalized,
    category: category,
    global_rarity: rarity,
    difficulty_score: difficulty
  };
}

// Log for debugging
function logClassification(input, result) {
  console.log('🔍 Classifying:', input.substring(0, 50) + '...');
  console.log('📊 Result:', JSON.stringify(result));
  return result;
}

// ⭐ Main classification function
export async function classifyAchievement(achievementText) {
  try {
    if (!achievementText || typeof achievementText !== "string") {
      throw new Error("achievementText must be a string");
    }

    // 🔥 If no API key → always fallback
    if (!genAI) {
      const result = fallbackClassifier(achievementText);
      console.log('📊 No API key - Fallback result:', result.global_rarity, result.category);
      return result;
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      Classify the following user achievement:

      1. normalized_achievement → A clean, concise version of the achievement text
      2. category → One of: Academic, Athletic, Creative, Professional, Personal, Social, Technical
      3. global_rarity → One of: Common, Uncommon, Rare, Epic, Legendary
      4. difficulty_score → A number from 1 to 5 (1=trivial, 5=extremely difficult)

      Respond ONLY with valid JSON:
      {
        "normalized_achievement": "",
        "category": "",
        "global_rarity": "",
        "difficulty_score": 0
      }

      Achievement: "${achievementText}"
    `;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    let parsed;
    try {
      // Try to extract JSON from the response (handle markdown code blocks)
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (err) {
      console.log("❌ AI Response not JSON. Falling back.");
      const result = fallbackClassifier(achievementText);
      console.log('📊 JSON parse error - Fallback result:', result.global_rarity, result.category);
      return result;
    }

    // Validate parsed output
    if (!parsed.normalized_achievement || !parsed.category || !parsed.global_rarity || !parsed.difficulty_score) {
      console.log("❌ Missing fields in AI response. Falling back.");
      const result = fallbackClassifier(achievementText);
      console.log('📊 Missing fields - Fallback result:', result.global_rarity, result.category);
      return result;
    }

    // Ensure proper types and values
    return {
      normalized_achievement: String(parsed.normalized_achievement),
      category: String(parsed.category),
      global_rarity: mapRarity(parsed.global_rarity),
      difficulty_score: Math.min(5, Math.max(1, Number(parsed.difficulty_score) || 3))
    };

  } catch (err) {
    console.error("AI Classification Error:", err);
    const result = fallbackClassifier(achievementText);
    console.log('📊 Error fallback result:', result.global_rarity, result.category);
    return result;
  }
}
