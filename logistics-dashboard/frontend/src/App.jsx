import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import Dashboard from './components/Dashboard';
import { fetchRoutes } from './api';
import './index.css';

function App() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await fetchRoutes();
        setRoutes(data);
      } catch (error) {
        console.error("Failed to load routes", error);
      } finally {
        setLoading(false);
      }
    };

    loadRoutes();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Smart Logistics & Supply Chain Optimization</h1>
        <div className="status">
          {loading ? 'Loading active routes...' : `${routes.length} Active Routes`}
        </div>
      </header>
      
      <main className="app-main">
        <div className="map-container">
          <Map routes={routes} onSelectRoute={setSelectedRoute} />
        </div>
        
        {selectedRoute && (
          <div className="dashboard-wrapper">
            <Dashboard 
              selectedRoute={selectedRoute} 
              onClose={() => setSelectedRoute(null)} 
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
