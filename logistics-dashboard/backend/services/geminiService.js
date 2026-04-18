// backend/services/geminiService.js
const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini Client
// The API key is expected in the GEMINI_API_KEY environment variable
let ai = null;
try {
    ai = new GoogleGenAI({});
} catch (error) {
    console.warn("Warning: GEMINI_API_KEY is not set or valid. AI recommendations will be disabled.");
}

/**
 * Get AI recommendations for a specific route
 * @param {Object} route The route object containing weather, traffic, etc.
 * @returns {Promise<Object>} An object with `explanation` and `suggestion`
 */
async function getRouteRecommendation(route) {
    if (!ai) {
        return {
            explanation: "AI service is currently unavailable. Please provide a GEMINI_API_KEY.",
            suggestion: "Manual review of the route is required."
        };
    }

    const prompt = `
    You are an expert logistics and supply chain optimization AI.
    Analyze the following active delivery route and provide:
    1. An explanation of why the route is at risk based on the conditions.
    2. A specific, dynamic route adjustment or operational suggestion to mitigate the risk.

    Route Details:
    - Origin: ${route.origin}
    - Destination: ${route.destination}
    - Current Weather: ${route.weather}
    - Traffic Conditions: ${route.traffic}
    - Shipment Details: ${route.shipmentDetails}

    Please return ONLY a JSON object with the following structure, no markdown formatting or extra text:
    {
        "explanation": "Brief explanation of the risk here...",
        "suggestion": "Specific actionable suggestion here..."
    }
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                 responseMimeType: "application/json",
            }
        });

        const jsonStr = response.text();
        const result = JSON.parse(jsonStr);
        return result;
    } catch (error) {
        console.error("Error generating AI recommendation:", error);
        return {
            explanation: "Failed to generate AI explanation.",
            suggestion: "Please review the route manually."
        };
    }
}

module.exports = {
    getRouteRecommendation
};
