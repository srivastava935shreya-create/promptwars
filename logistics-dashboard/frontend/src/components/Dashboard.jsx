import React, { useState, useEffect } from 'react';
import { fetchAIRecommendation } from '../api';

const Dashboard = ({ selectedRoute, onClose }) => {
    const [aiResult, setAiResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (selectedRoute) {
            setAiResult(null); // Reset when route changes
            
            // Only fetch AI recommendation for Medium/High risk or if specifically requested
            // We'll fetch for any selected route for demonstration
            const getRecommendation = async () => {
                setLoading(true);
                try {
                    const result = await fetchAIRecommendation(selectedRoute.id);
                    setAiResult(result);
                } catch (error) {
                    setAiResult({
                        explanation: "Error fetching AI data.",
                        suggestion: "Please try again later."
                    });
                } finally {
                    setLoading(false);
                }
            };
            
            getRecommendation();
        }
    }, [selectedRoute]);

    if (!selectedRoute) return null;

    return (
        <div className="dashboard-panel">
            <div className="dashboard-header">
                <h2>Route Details</h2>
                <button onClick={onClose} className="close-btn">&times;</button>
            </div>
            
            <div className="route-info">
                <div className="info-row">
                    <span className="label">Origin:</span>
                    <span className="value">{selectedRoute.origin}</span>
                </div>
                <div className="info-row">
                    <span className="label">Destination:</span>
                    <span className="value">{selectedRoute.destination}</span>
                </div>
                <div className="info-row">
                    <span className="label">Risk Level:</span>
                    <span className={`value risk-${selectedRoute.riskLevel.toLowerCase()}`}>
                        {selectedRoute.riskLevel}
                    </span>
                </div>
                <div className="info-row">
                    <span className="label">Weather:</span>
                    <span className="value">{selectedRoute.weather}</span>
                </div>
                <div className="info-row">
                    <span className="label">Traffic:</span>
                    <span className="value">{selectedRoute.traffic}</span>
                </div>
                <div className="info-row">
                    <span className="label">Cargo:</span>
                    <span className="value">{selectedRoute.shipmentDetails}</span>
                </div>
            </div>

            <div className="ai-section">
                <h3>AI Assistant (Gemini)</h3>
                {loading ? (
                    <div className="loading">Analyzing route conditions...</div>
                ) : aiResult ? (
                    <div className="ai-content">
                        <div className="ai-explanation">
                            <strong>Risk Analysis:</strong>
                            <p>{aiResult.explanation}</p>
                        </div>
                        <div className="ai-suggestion">
                            <strong>Recommended Action:</strong>
                            <p>{aiResult.suggestion}</p>
                        </div>
                    </div>
                ) : (
                    <p>No recommendation available.</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
