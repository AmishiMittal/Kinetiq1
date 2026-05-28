// src/data.js
export const athletes = [
    {
        id: 1,
        name: "Player_1",
        riskScore: 82,
        advice: "High ACWR spike detected. Reduced sprint volume recommended.",
        history: [
            { day: 'Mon', load: 1.1, recovery: 85 },
            { day: 'Tue', load: 1.8, recovery: 40 },
            { day: 'Wed', load: 1.4, recovery: 55 }
        ]
    },
    {
        id: 2,
        name: "Player_2",
        riskScore: 15,
        advice: "Optimal recovery levels. Full intensity cleared.",
        history: [
            { day: 'Mon', load: 0.9, recovery: 92 },
            { day: 'Tue', load: 1.1, recovery: 88 },
            { day: 'Wed', load: 1.0, recovery: 95 }
        ]
    }
];