import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { io } from 'socket.io-client';

// Fix for default marker icons in Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Ambulance Icon
const ambulanceIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/1032/1032989.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
  className: 'ambulance-marker' // Used for custom animations in CSS
});

// Component to handle map center updates
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  map.setView(center, zoom);
  return null;
};

const TrackingMap = ({ bookingId }) => {
  const [driverLocation, setDriverLocation] = useState({ lat: 40.7128, lng: -74.0060 });
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.emit('join', 'tracking');

    newSocket.on('locationUpdate', (data) => {
      if (data.lat && data.lng) {
        setDriverLocation({ lat: data.lat, lng: data.lng });
      }
    });

    return () => newSocket.disconnect();
  }, [bookingId]);

  return (
    <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-md border border-gray-100">
      <MapContainer
        center={[driverLocation.lat, driverLocation.lng]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ChangeView center={[driverLocation.lat, driverLocation.lng]} zoom={13} />
        <Marker position={[driverLocation.lat, driverLocation.lng]} icon={ambulanceIcon}>
          <Popup>
            Ambulance is on the way! <br /> Status: Active
          </Popup>
        </Marker>
      </MapContainer>
      <style>{`
        .ambulance-marker {
          filter: drop-shadow(0 0 10px rgba(225, 29, 72, 0.5));
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default TrackingMap;
