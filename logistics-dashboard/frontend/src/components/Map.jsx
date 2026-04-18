import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons based on risk
const getIconForRisk = (riskLevel) => {
    let color = 'green';
    if (riskLevel === 'High') color = 'red';
    if (riskLevel === 'Medium') color = 'orange';

    return new L.Icon({
        iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
};

const Map = ({ routes, onSelectRoute }) => {
    // Center map on the US roughly
    const center = [39.8283, -98.5795];

    return (
        <MapContainer center={center} zoom={4} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            {routes.map((route) => (
                <Marker 
                    key={route.id} 
                    position={route.currentLocation} 
                    icon={getIconForRisk(route.riskLevel)}
                    eventHandlers={{
                        click: () => onSelectRoute(route),
                    }}
                >
                    <Popup>
                        <div>
                            <strong>{route.origin} &rarr; {route.destination}</strong><br/>
                            Risk Level: <span style={{ color: route.riskLevel === 'High' ? 'red' : route.riskLevel === 'Medium' ? 'orange' : 'green'}}>{route.riskLevel}</span><br/>
                            Driver: {route.driver}<br/>
                            <button className="view-details-btn" onClick={(e) => { e.stopPropagation(); onSelectRoute(route); }}>View Details</button>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};

export default Map;
