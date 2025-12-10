// Predefined fables for recommendations
// Each fable has ageGroups (appropriate age ranges) and categories

const recommendedFables = [
    // FITNESS - Age-appropriate challenges
    {
        name: 'First 5K Run',
        description: 'Complete your first 5 kilometer run',
        category: 'Fitness',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 25
    },
    {
        name: 'Morning Workout Streak',
        description: 'Complete 7 days of morning workouts',
        category: 'Fitness',
        globalRarity: 'Uncommon',
        difficulty: 3,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 50
    },
    {
        name: 'Climb a Mountain',
        description: 'Successfully summit a mountain peak',
        category: 'Fitness',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults'],
        xp: 150
    },
    {
        name: 'Learn to Swim',
        description: 'Learn to swim confidently',
        category: 'Fitness',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['kids', 'teens'],
        xp: 30
    },
    {
        name: 'Marathon Finisher',
        description: 'Complete a full 42km marathon',
        category: 'Fitness',
        globalRarity: 'Legendary',
        difficulty: 5,
        ageGroups: ['youngAdults', 'adults'],
        xp: 300
    },

    // LEARNING - Educational achievements
    {
        name: 'Read 10 Books',
        description: 'Finish reading 10 books in a year',
        category: 'Learning',
        globalRarity: 'Uncommon',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 50
    },
    {
        name: 'Learn a New Language',
        description: 'Achieve conversational fluency in a new language',
        category: 'Learning',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 200
    },
    {
        name: 'Master Multiplication Tables',
        description: 'Memorize all multiplication tables up to 12',
        category: 'Learning',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['kids'],
        xp: 25
    },
    {
        name: 'Complete an Online Course',
        description: 'Finish a full online course with certification',
        category: 'Learning',
        globalRarity: 'Uncommon',
        difficulty: 3,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 75
    },
    {
        name: 'Learn to Code',
        description: 'Build your first working program or app',
        category: 'Learning',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 100
    },

    // CAREER - Professional milestones
    {
        name: 'First Job Interview',
        description: 'Complete your first professional job interview',
        category: 'Career',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['teens', 'youngAdults'],
        xp: 30
    },
    {
        name: 'Get Promoted',
        description: 'Earn a promotion at work',
        category: 'Career',
        globalRarity: 'Rare',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults'],
        xp: 150
    },
    {
        name: 'Start a Business',
        description: 'Launch your own business or startup',
        category: 'Career',
        globalRarity: 'Legendary',
        difficulty: 5,
        ageGroups: ['youngAdults', 'adults', 'matureAdults'],
        xp: 300
    },
    {
        name: 'First Internship',
        description: 'Complete a summer internship',
        category: 'Career',
        globalRarity: 'Uncommon',
        difficulty: 2,
        ageGroups: ['teens', 'youngAdults'],
        xp: 50
    },
    {
        name: 'Lead a Team',
        description: 'Successfully lead a project team',
        category: 'Career',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults'],
        xp: 175
    },

    // CREATIVE - Artistic and creative achievements
    {
        name: 'Learn an Instrument',
        description: 'Learn to play a musical instrument',
        category: 'Creative',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 100
    },
    {
        name: 'First Painting',
        description: 'Complete your first canvas painting',
        category: 'Creative',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 25
    },
    {
        name: 'Write a Story',
        description: 'Write and finish a short story',
        category: 'Creative',
        globalRarity: 'Uncommon',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 50
    },
    {
        name: 'Perform on Stage',
        description: 'Perform in front of a live audience',
        category: 'Creative',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 150
    },
    {
        name: 'Publish a Book',
        description: 'Write and publish a book',
        category: 'Creative',
        globalRarity: 'Legendary',
        difficulty: 5,
        ageGroups: ['youngAdults', 'adults', 'matureAdults'],
        xp: 350
    },

    // ADVENTURE - Exploration achievements
    {
        name: 'First Solo Trip',
        description: 'Take your first solo travel adventure',
        category: 'Adventure',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['youngAdults', 'adults'],
        xp: 100
    },
    {
        name: 'Go Camping',
        description: 'Spend a night camping in nature',
        category: 'Adventure',
        globalRarity: 'Common',
        difficulty: 1,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 20
    },
    {
        name: 'Learn to Drive',
        description: 'Get your drivers license',
        category: 'Adventure',
        globalRarity: 'Uncommon',
        difficulty: 3,
        ageGroups: ['teens', 'youngAdults'],
        xp: 75
    },
    {
        name: 'Skydiving',
        description: 'Complete a skydiving jump',
        category: 'Adventure',
        globalRarity: 'Legendary',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults'],
        xp: 250
    },
    {
        name: 'Visit 5 Countries',
        description: 'Travel to 5 different countries',
        category: 'Adventure',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults', 'matureAdults'],
        xp: 200
    },

    // SOCIAL - Interpersonal achievements
    {
        name: 'Make 5 New Friends',
        description: 'Form 5 new meaningful friendships',
        category: 'Social',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 30
    },
    {
        name: 'Public Speaking',
        description: 'Give a speech in front of 50+ people',
        category: 'Social',
        globalRarity: 'Rare',
        difficulty: 4,
        ageGroups: ['teens', 'youngAdults', 'adults'],
        xp: 125
    },
    {
        name: 'Volunteer for 100 Hours',
        description: 'Complete 100 hours of volunteer work',
        category: 'Social',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 175
    },
    {
        name: 'Organize an Event',
        description: 'Plan and host a successful community event',
        category: 'Social',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['youngAdults', 'adults'],
        xp: 100
    },

    // TRAVEL - Exploration milestones
    {
        name: 'First Flight',
        description: 'Take your first airplane flight',
        category: 'Travel',
        globalRarity: 'Common',
        difficulty: 1,
        ageGroups: ['kids', 'teens', 'youngAdults'],
        xp: 20
    },
    {
        name: 'Road Trip',
        description: 'Complete a road trip over 500 miles',
        category: 'Travel',
        globalRarity: 'Uncommon',
        difficulty: 2,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 50
    },
    {
        name: 'Visit a World Wonder',
        description: 'Visit one of the 7 wonders of the world',
        category: 'Travel',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 200
    },

    // FINANCE - Money management
    {
        name: 'First Savings Goal',
        description: 'Save up for and reach your first savings goal',
        category: 'Finance',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults'],
        xp: 30
    },
    {
        name: 'Emergency Fund',
        description: 'Build a 3-month emergency fund',
        category: 'Finance',
        globalRarity: 'Rare',
        difficulty: 4,
        ageGroups: ['youngAdults', 'adults', 'matureAdults'],
        xp: 125
    },
    {
        name: 'First Investment',
        description: 'Make your first investment',
        category: 'Finance',
        globalRarity: 'Uncommon',
        difficulty: 3,
        ageGroups: ['youngAdults', 'adults'],
        xp: 75
    },
    {
        name: 'Become Debt-Free',
        description: 'Pay off all personal debts',
        category: 'Finance',
        globalRarity: 'Legendary',
        difficulty: 5,
        ageGroups: ['youngAdults', 'adults', 'matureAdults'],
        xp: 300
    },

    // HEALTH - Wellness achievements
    {
        name: 'Healthy Eating Week',
        description: 'Eat healthy home-cooked meals for a week',
        category: 'Health',
        globalRarity: 'Common',
        difficulty: 2,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 25
    },
    {
        name: 'Meditation Master',
        description: 'Maintain a 30-day meditation streak',
        category: 'Health',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 100
    },
    {
        name: 'Sleep Champion',
        description: 'Maintain a healthy sleep schedule for 30 days',
        category: 'Health',
        globalRarity: 'Uncommon',
        difficulty: 3,
        ageGroups: ['teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 60
    },

    // GAMING - Gaming achievements
    {
        name: 'Complete a Game 100%',
        description: 'Achieve 100% completion in a video game',
        category: 'Gaming',
        globalRarity: 'Rare',
        difficulty: 3,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults'],
        xp: 75
    },
    {
        name: 'Win a Tournament',
        description: 'Win a competitive gaming tournament',
        category: 'Gaming',
        globalRarity: 'Epic',
        difficulty: 4,
        ageGroups: ['teens', 'youngAdults', 'adults'],
        xp: 150
    },
    {
        name: 'Learn Chess',
        description: 'Learn to play chess and beat a skilled opponent',
        category: 'Gaming',
        globalRarity: 'Uncommon',
        difficulty: 2,
        ageGroups: ['kids', 'teens', 'youngAdults', 'adults', 'matureAdults'],
        xp: 50
    }
];

// Helper function to get age group from numeric age
const getAgeGroup = (age) => {
    if (age >= 5 && age <= 12) return 'kids';
    if (age >= 13 && age <= 17) return 'teens';
    if (age >= 18 && age <= 25) return 'youngAdults';
    if (age >= 26 && age <= 40) return 'adults';
    return 'matureAdults';
};

// Get recommendations based on age and interests
const getRecommendations = (age, interests = [], limit = 12) => {
    const ageGroup = getAgeGroup(age);

    // Filter by age appropriateness
    let filtered = recommendedFables.filter(fable =>
        fable.ageGroups.includes(ageGroup)
    );

    // Score and sort by interest match
    const scored = filtered.map(fable => {
        let score = 0;
        if (interests.includes(fable.category)) {
            score += 10;
        }
        // Add variety by including some random scoring
        score += Math.random() * 3;
        return { ...fable, score };
    });

    // Sort by score and limit
    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map(({ score, ...fable }) => fable);
};

module.exports = {
    recommendedFables,
    getAgeGroup,
    getRecommendations
};
