"use client";
import { MapContainer, TileLayer, Polygon, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapaResiduos({ zonas }) {
  // Coordenadas centrales aproximadas de Estancia Vieja
  const center = [-31.383416, -64.526704];

  return (
    <MapContainer 
      center={center} 
      zoom={14} 
      style={{ height: '100%', width: '100%', minHeight: '400px', borderRadius: '1.5rem', zIndex: 0 }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {zonas.map((zona) => {
        if (!zona.coordenadas_poligono) return null;
        try {
          // Parseamos las coordenadas (el admin las guarda como texto JSON)
          const positions = typeof zona.coordenadas_poligono === 'string' 
            ? JSON.parse(zona.coordenadas_poligono) 
            : zona.coordenadas_poligono;

          if (Array.isArray(positions) && positions.length > 0) {
            return (
              <Polygon 
                key={zona.id} 
                positions={positions} 
                pathOptions={{ color: zona.color_hex, fillColor: zona.color_hex, fillOpacity: 0.5 }}
              >
                <Popup>
                  <strong className="text-gray-900">{zona.barrio}</strong><br/>
                  <span className="text-gray-600">Recolección: {zona.dia_semana}</span>
                </Popup>
              </Polygon>
            );
          }
        } catch (error) {
          console.error("Error al cargar polígono de barrio", zona.barrio);
        }
        return null;
      })}
    </MapContainer>
  );
}