import React, { useState, useEffect } from 'react';
import { colors } from '../utils/colors';

const MotivationWidget = ({ streak, level, name }) => {
    const [quote, setQuote] = useState(null);

    const quotes = [
        { text: "Every achievement starts with the decision to try.", category: "general" },
        { text: "Success is the sum of small efforts repeated daily.", category: "streak" },
        { text: "The only way to do great work is to love what you do.", category: "general" },
        { text: "Believe you can and you're halfway there.", category: "general" },
        { text: "Your streak is a testament to your dedication.", category: "streak" },
        { text: "Progress, not perfection.", category: "general" },
        { text: "Champions keep playing until they get it right.", category: "streak" },
        { text: "Dream big. Work hard. Stay focused.", category: "general" },
        { text: "Excellence is not a destination but a continuous journey.", category: "level" },
        { text: "The harder you work, the luckier you get.", category: "general" },
        { text: "Turn your ambitions into achievements.", category: "general" },
        { text: "Consistency is the key to unlocking your potential.", category: "streak" },
    ];

    useEffect(() => {
        // Select quote based on user context
        let relevantQuotes = quotes;

        if (streak?.currentStreak >= 7) {
            relevantQuotes = quotes.filter(q => q.category === 'streak');
        } else if (level >= 10) {
            relevantQuotes = quotes.filter(q => q.category === 'level' || q.category === 'general');
        }

        // Random quote from relevant ones
        const randomQuote = relevantQuotes[Math.floor(Math.random() * relevantQuotes.length)];
        setQuote(randomQuote);
    }, [streak, level]);

    if (!quote) return null;

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${colors.border}`,
            borderRadius: '20px',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Subtle glow */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
                pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    fontSize: '24px',
                    marginBottom: '12px',
                    opacity: 0.8,
                    color: colors.primary,
                }}>
                    ◇
                </div>

                <p style={{
                    margin: '0 0 16px 0',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: colors.textPrimary,
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                }}>
                    "{quote.text}"
                </p>

                {name && (
                    <p style={{
                        margin: 0,
                        fontSize: '13px',
                        color: colors.textSecondary,
                    }}>
                        Keep going, {name}!
                    </p>
                )}
            </div>
        </div>
    );
};

export default MotivationWidget;
