"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PARADAS_LINEA_1, PARADAS_LINEA_2 } from "../lib/rutasTransporte";

const crearIconoBus = (color, numero) =>
  L.divIcon({
    html: `<div style="background:${color};color:white;width:38px;height:38px;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:17px;border:3px solid white;box-shadow:0 4px 12px rgba(0,0,0,0.35);position:relative;">
      🚌
      <span style="position:absolute;bottom:-6px;right:-6px;background:#111827;color:white;font-size:10px;font-weight:800;width:18px;height:18px;border-radius:9999px;display:flex;align-items:center;justify-content:center;border:2px solid white;">${numero}</span>
    </div>`,
    className: "",
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });

const busIcon1 = crearIconoBus("#0d9488", "1");
const busIcon2 = crearIconoBus("#2563eb", "2");

async function obtenerRutaPorCalles(paradas) {
  try {
    const coords = paradas.map((p) => `${p.lng},${p.lat}`).join(";");
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`
    );
    const data = await res.json();
    if (data.routes && data.routes[0]?.geometry?.coordinates) {
      return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    }
  } catch (err) {
    console.warn("No se pudo cargar OSRM, usando ruta directa:", err);
  }
  return paradas.map((p) => [p.lat, p.lng]);
}

export default function MapaTransporte({ onActualizarUnidades }) {
  const [rutaCalles1, setRutaCalles1] = useState(PARADAS_LINEA_1.map((p) => [p.lat, p.lng]));
  const [rutaCalles2, setRutaCalles2] = useState(PARADAS_LINEA_2.map((p) => [p.lat, p.lng]));
  const [idx1, setIdx1] = useState(0);
  const [idx2, setIdx2] = useState(0);

  useEffect(() => {
    obtenerRutaPorCalles(PARADAS_LINEA_1).then((pts) => setRutaCalles1(pts));
    obtenerRutaPorCalles(PARADAS_LINEA_2).then((pts) => setRutaCalles2(pts));
  }, []);

  useEffect(() => {
    if (rutaCalles1.length === 0) return;
    const intervalo = setInterval(() => {
      setIdx1((prev) => (prev + 1) % rutaCalles1.length);
    }, 220);
    return () => clearInterval(intervalo);
  }, [rutaCalles1]);

  useEffect(() => {
    if (rutaCalles2.length === 0) return;
    const intervalo = setInterval(() => {
      setIdx2((prev) => (prev + 1) % rutaCalles2.length);
    }, 260);
    return () => clearInterval(intervalo);
  }, [rutaCalles2]);

  useEffect(() => {
    if (!onActualizarUnidades) return;

    const calcularParadas = (idx, totalPuntos, paradas) => {
      const progreso = totalPuntos > 1 ? idx / (totalPuntos - 1) : 0;
      const paradaIdx = Math.min(Math.floor(progreso * (paradas.length - 1)), paradas.length - 2);
      return {
        actual: paradas[paradaIdx],
        proxima: paradas[paradaIdx + 1],
      };
    };

    const estado1 = calcularParadas(idx1, rutaCalles1.length, PARADAS_LINEA_1);
    const estado2 = calcularParadas(idx2, rutaCalles2.length, PARADAS_LINEA_2);
    onActualizarUnidades(estado1, estado2);
  }, [idx1, idx2, rutaCalles1.length, rutaCalles2.length, onActualizarUnidades]);

  const pos1 = rutaCalles1[idx1] || [PARADAS_LINEA_1[0].lat, PARADAS_LINEA_1[0].lng];
  const pos2 = rutaCalles2[idx2] || [PARADAS_LINEA_2[0].lat, PARADAS_LINEA_2[0].lng];

  return (
    <MapContainer center={[-31.3820, -64.5225]} zoom={15} className="w-full h-full min-h-[460px] z-0">
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Polyline positions={rutaCalles1} pathOptions={{ color: "#0d9488", weight: 5, opacity: 0.85 }} />
      {PARADAS_LINEA_1.slice(0, -1).map((parada, idx) => (
        <CircleMarker
          key={`l1-${idx}`}
          center={[parada.lat, parada.lng]}
          radius={6}
          pathOptions={{ color: "#0f766e", fillColor: "#ffffff", fillOpacity: 1, weight: 3 }}
        >
          <Popup>
            <strong>Línea 01</strong><br />
            {parada.nombre}
          </Popup>
        </CircleMarker>
      ))}

      <Polyline positions={rutaCalles2} pathOptions={{ color: "#2563eb", weight: 5, opacity: 0.8, dashArray: "10 6" }} />
      {PARADAS_LINEA_2.slice(0, -1).map((parada, idx) => (
        <CircleMarker
          key={`l2-${idx}`}
          center={[parada.lat, parada.lng]}
          radius={6}
          pathOptions={{ color: "#1d4ed8", fillColor: "#ffffff", fillOpacity: 1, weight: 3 }}
        >
          <Popup>
            <strong>Línea 02</strong><br />
            {parada.nombre}
          </Popup>
        </CircleMarker>
      ))}

      <Marker position={pos1} icon={busIcon1}>
        <Popup>
          <strong>Unidad 01 - Línea Urbana 01</strong><br />
          Circuito Comuna → Costanera → Comuna
        </Popup>
      </Marker>

      <Marker position={pos2} icon={busIcon2}>
        <Popup>
          <strong>Unidad 02 - Línea Urbana 02</strong><br />
          Circuito Comuna → Barrios Norte/Sur → Comuna
        </Popup>
      </Marker>
    </MapContainer>
  );
}