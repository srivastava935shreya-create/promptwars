require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getActiveRoutes } = require('./services/mockData');
const { assignRisks } = require('./services/riskAnalysis');
const { getRouteRecommendation } = require('./services/geminiService');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Endpoint to get all active routes with risk levels
app.get('/api/routes', (req, res) => {
    const rawRoutes = getActiveRoutes();
    const routesWithRisk = assignRisks(rawRoutes);
    res.json(routesWithRisk);
});

// Endpoint to get AI recommendations for a specific route
app.post('/api/recommendations', async (req, res) => {
    const { routeId } = req.body;
    
    if (!routeId) {
        return res.status(400).json({ error: "routeId is required" });
    }

    const rawRoutes = getActiveRoutes();
    const route = rawRoutes.find(r => r.id === routeId);

    if (!route) {
        return res.status(404).json({ error: "Route not found" });
    }

    // Assign risk to the specific route
    const routesWithRisk = assignRisks([route]);
    const analyzedRoute = routesWithRisk[0];

    const recommendation = await getRouteRecommendation(analyzedRoute);
    
    res.json(recommendation);
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
