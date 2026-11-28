"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const RUTA = [
  { lat: -31.379249, lng: -64.516322, nombre: "Salida: Comuna de Estancia Vieja" },
  { lat: -31.379304, lng: -64.517159, nombre: "Parada 2: Plaza / Dispensario" },
  { lat: -31.379221, lng: -64.521462, nombre: "Parada 3: Primaria Estancia Vieja Dr COSME argerich anexo" },
  { lat: -31.381815, lng: -64.531018, nombre: "Parada 4: Monumento al Indio Bamba" },
  { lat: -31.389151, lng: -64.523476, nombre: "Parada 5: Costanera / Balneario" },
  { lat: -31.386395, lng: -64.517264, nombre: "Parada 6: Barrio Centro (Regreso)" },
  { lat: -31.379249, lng: -64.516322, nombre: "Llegada: Comuna de Estancia Vieja" },
];

const busIcon = L.divIcon({
  html: `<div style="background:#0d9488;color:white;width:38px;height:38px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:19px;border:3px solid white;box-shadow:0 4px 12px rgba(0,0,0,0.35);">🚌</div>`,
  className: "",
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

export default function MapaTransporte({ onCambioParada }) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => {
        const siguiente = (prev + 1) % RUTA.length;
        if (onCambioParada) onCambioParada(RUTA[siguiente], RUTA[(siguiente + 1) % RUTA.length]);
        return siguiente;
      });
    }, 2800);
    return () => clearInterval(intervalo);
  }, [onCambioParada]);

  const posicionActual = RUTA[indice];
  const coordenadas = RUTA.map((p) => [p.lat, p.lng]);

  return (
    <MapContainer center={[-31.3856, -64.5352]} zoom={15} className="w-full h-full min-h-[420px] z-0">
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={coordenadas} pathOptions={{ color: "#0d9488", weight: 5, opacity: 0.85 }} />

      {RUTA.slice(0, -1).map((parada, idx) => (
        <CircleMarker
          key={idx}
          center={[parada.lat, parada.lng]}
          radius={6}
          pathOptions={{ color: "#0f766e", fillColor: "#ffffff", fillOpacity: 1, weight: 3 }}
        >
          <Popup><strong>{parada.nombre}</strong></Popup>
        </CircleMarker>
      ))}

      <Marker position={[posicionActual.lat, posicionActual.lng]} icon={busIcon}>
        <Popup>
          <strong>Unidad 01 - Circuito Comunal</strong><br />
          {posicionActual.nombre}
        </Popup>
      </Marker>
    </MapContainer>
  );
}