// backend/services/mockData.js

const mockRoutes = [
  {
    id: "route-101",
    origin: "New York, NY",
    destination: "Boston, MA",
    currentLocation: [41.3, -72.9], // near New Haven
    weather: "Clear",
    traffic: "Light",
    shipmentDetails: "Electronics, Time-sensitive",
    driver: "John Doe"
  },
  {
    id: "route-102",
    origin: "Chicago, IL",
    destination: "Detroit, MI",
    currentLocation: [42.1, -86.4], // near St Joseph
    weather: "Heavy Snow",
    traffic: "Severe Congestion",
    shipmentDetails: "Medical Supplies",
    driver: "Jane Smith"
  },
  {
    id: "route-103",
    origin: "Los Angeles, CA",
    destination: "San Francisco, CA",
    currentLocation: [35.3, -119.3], // Central Valley
    weather: "Light Rain",
    traffic: "Moderate",
    shipmentDetails: "Consumer Goods",
    driver: "Mike Johnson"
  },
  {
    id: "route-104",
    origin: "Miami, FL",
    destination: "Orlando, FL",
    currentLocation: [26.7, -80.0], // near West Palm Beach
    weather: "Thunderstorm",
    traffic: "Heavy",
    shipmentDetails: "Perishables",
    driver: "Emily Davis"
  },
  {
    id: "route-105",
    origin: "Seattle, WA",
    destination: "Portland, OR",
    currentLocation: [46.7, -122.9], // near Centralia
    weather: "Cloudy",
    traffic: "Light",
    shipmentDetails: "Industrial Equipment",
    driver: "Chris Lee"
  }
];

function getActiveRoutes() {
  // In a real scenario, this would query a database or stream
  return mockRoutes;
}

module.exports = {
  getActiveRoutes
};
