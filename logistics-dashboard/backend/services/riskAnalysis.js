// backend/services/riskAnalysis.js

/**
 * Analyzes route conditions to determine the risk level.
 * @param {Object} route
 * @returns {String} 'Low', 'Medium', or 'High'
 */
function calculateRiskLevel(route) {
  const { weather, traffic } = route;
  
  let riskScore = 0;

  // Weather risk
  const weatherLower = weather.toLowerCase();
  if (weatherLower.includes('snow') || weatherLower.includes('thunderstorm') || weatherLower.includes('hurricane')) {
    riskScore += 3;
  } else if (weatherLower.includes('rain') || weatherLower.includes('fog')) {
    riskScore += 1;
  }

  // Traffic risk
  const trafficLower = traffic.toLowerCase();
  if (trafficLower.includes('severe') || trafficLower.includes('closure')) {
    riskScore += 3;
  } else if (trafficLower.includes('heavy') || trafficLower.includes('moderate')) {
    riskScore += 1;
  }

  // Determine level
  if (riskScore >= 4) {
    return 'High';
  } else if (riskScore >= 2) {
    return 'Medium';
  } else {
    return 'Low';
  }
}

function assignRisks(routes) {
  return routes.map(route => ({
    ...route,
    riskLevel: calculateRiskLevel(route)
  }));
}

module.exports = {
  assignRisks,
  calculateRiskLevel
};
