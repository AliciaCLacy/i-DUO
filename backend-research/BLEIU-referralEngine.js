// BLEIU-referralEngine.js
// Suggests affiliate-based experiences, resources, and rituals aligned with user emotion, seal type, vault level, and lineage restoration goals.
const referralEngine = {
  matchEmotionToCategory(emotionSeal) {
    const emotionMap = {
      "Restoration": ["therapy", "travel", "music"],
      "Curiosity": ["research", "concerts", "group experiences"],
      "Protection": ["GPS", "telehealth", "private retreats"],
      "Union": ["dining", "match mixes", "ritual scrolls"],
      "Grief": ["music therapy", "ancestral journeys", "solo rituals"],
      "Joy": ["group travel", "art outings", "festivals"]
    };
    return emotionMap[emotionSeal] || ["music"];
  },

  generateReferralBundle(emotionSeal, vaultLevel, userLocation) {
    const categories = this.matchEmotionToCategory(emotionSeal);

    let bundle = categories.map((category) => {
      switch (category) {
        case "therapy":
          return {
            name: "Calmerry Online Therapy",
            url: "https://www.calmerry.com/?affiliateBLEIU",
            description: "Seal-based CBT & journaling support · $150 referral"
          };
        case "music":
          return {
            name: "Spotify Healing Mix",
            url: "https://open.spotify.com/?affiliateBLEIU",
            description: "Add vault mixes to your playlist · stream for free"
          };
        case "dining":
          return {
            name: "OpenTable Ritual Reservation",
            url: "https://www.opentable.com/?affiliateBLEIU",
            description: "Book ancestral dinner for vault celebration"
          };
        case "GPS":
          return {
            name: "Family1st Personal Tracker",
            url: "https://www.family1st.io/?affiliateBLEIU",
            description: "Match-safe GPS wearable · vault certified"
          };
        case "travel":
          return {
            name: "Expedia Pilgrimage Builder",
            url: "https://www.expedia.com/?affiliateBLEIU",
            description: `Plan your Vault ${vaultLevel} lineage journey`
          };
        case "research":
          return {
            name: "ScienceOpen Ritual Studies",
            url: "https://www.scienceopen.com/?affiliateBLEIU",
            description: "Find ancestral healing research · Open access"
          };
        default:
          return {
            name: "BLEIU Curated Mix",
            url: "https://bleiu.org/memoryMixes",
            description: "Emotion-linked mixes · licensed for seal reflection"
          };
      }
    });

    return {
      location: userLocation,
      emotionSeal,
      vaultLevel,
      referrals: bundle
    };
  }
};

module.exports = referralEngine;
const referralEngine = {
  matchEmotionToCategory(emotionSeal) {
    // [Same as previous mapping]
  },

  suggestSafeLocations(emotionSeal, userLocation, matchStatus) {
    const safeLocations = {
      York: {
        "Restoration": [
          { name: "Heritage Hill Healing Garden", type: "Park", affiliate: null },
          { name: "MossTone Café", type: "Restaurant", affiliate: "https://restaurant.com/mosstone?BLEIU" }
        ],
        "Union": [
          { name: "SealLight Bistro", type: "Dinner", affiliate: "https://opentable.com/seallight?BLEIU" },
          { name: "VaultView Planetarium", type: "Venue", affiliate: "https://stubhub.com/vaultview?BLEIU" }
        ],
        "Curiosity": [
          { name: "GlyphWorks Studio", type: "Workshop", affiliate: "https://eventbrite.com/glyphworks?BLEIU" }
        ]
      },
      Default: [
        { name: "BLEIU Café Meetup", type: "Neutral", affiliate: "https://openTable.com" }
      ]
    };

    const cityOptions = safeLocations[userLocation] || safeLocations["Default"];
    return cityOptions.filter(loc => loc && emotionSeal in safeLocations[userLocation] ? loc : true);
  },

  generateReferralBundle(emotionSeal, vaultLevel, userLocation, matchStatus) {
    const categories = this.matchEmotionToCategory(emotionSeal);
    const safeOutings = this.suggestSafeLocations(emotionSeal, userLocation, matchStatus);

    let bundle = categories.map((category) => {
      // [Same affiliate bundle logic as before]
    });

    return {
      location: userLocation,
      emotionSeal,
      vaultLevel,
      matchStatus,
      referrals: bundle,
      safeDateLocations: safeOutings
    };
  }
};

module.exports = referralEngine;

{
  "location": "York",
  "emotionSeal": "Union",
  "vaultLevel": 3,
  "matchStatus": "active",
  "referrals": [
    { name: "OpenTable Ritual Reservation", url: "https://opentable.com/?affiliateBLEIU", description: "Book ancestral dinner..." }
  ],
  "safeDateLocations": [
    { name: "SealLight Bistro", type: "Dinner", affiliate: "https://opentable.com/seallight?BLEIU" },
    { name: "VaultView Planetarium", type: "Venue", affiliate: "https://stubhub.com/vaultview?BLEIU" }
  ]
}
