"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export const PARADAS_LINEA_1 = [
  { lat: -31.379249, lng: -64.516322, nombre: "Salida: Comuna de Estancia Vieja", horarios: "07:00 • 08:30 • 10:00 • 12:00 • 14:30 • 17:00 • 19:30", dias: "Lun a Sáb" },
  { lat: -31.379304, lng: -64.517159, nombre: "Parada 2: Plaza / Dispensario", horarios: "07:04 • 08:34 • 10:04 • 12:04 • 14:34 • 17:04 • 19:34", dias: "Lun a Sáb" },
  { lat: -31.379221, lng: -64.521462, nombre: "Parada 3: Primaria Dr. Cosme Argerich", horarios: "07:10 • 08:40 • 10:10 • 12:10 • 14:40 • 17:10 • 19:40", dias: "Lun a Sáb" },
  { lat: -31.381815, lng: -64.531018, nombre: "Parada 4: Monumento al Indio Bamba", horarios: "07:18 • 08:48 • 10:18 • 12:18 • 14:48 • 17:18 • 19:48", dias: "Lun a Sáb" },
  { lat: -31.389151, lng: -64.523476, nombre: "Parada 5: Costanera / Balneario", horarios: "07:25 • 08:55 • 10:25 • 12:25 • 14:55 • 17:25 • 19:55", dias: "Lun a Sáb" },
  { lat: -31.386395, lng: -64.517264, nombre: "Parada 6: Barrio Yaco", horarios: "07:32 • 09:02 • 10:32 • 12:32 • 15:02 • 17:32 • 20:02", dias: "Lun a Sáb" },
  { lat: -31.379249, lng: -64.516322, nombre: "Llegada: Comuna de Estancia Vieja", horarios: "07:40 • 09:10 • 10:40 • 12:40 • 15:10 • 17:40 • 20:10", dias: "Lun a Sáb" },
];

export const PARADAS_LINEA_2 = [
  { lat: -31.379249, lng: -64.516322, nombre: "Salida: Comuna de Estancia Vieja", horarios: "07:30 • 09:00 • 11:00 • 13:00 • 15:30 • 18:00 • 20:00", dias: "Lun a Vie" },
  { lat: -31.375800, lng: -64.520500, nombre: "Parada 2: Barrio Malvinas Argentinas", horarios: "07:36 • 09:06 • 11:06 • 13:06 • 15:36 • 18:06 • 20:06", dias: "Lun a Vie" },
  { lat: -31.377500, lng: -64.527500, nombre: "Parada 3: Barrio Bamba", horarios: "07:43 • 09:13 • 11:13 • 13:13 • 15:43 • 18:13 • 20:13", dias: "Lun a Vie" },
  { lat: -31.381815, lng: -64.531018, nombre: "Parada 4: Monumento al Indio Bamba", horarios: "07:50 • 09:20 • 11:20 • 13:20 • 15:50 • 18:20 • 20:20", dias: "Lun a Vie" },
  { lat: -31.385500, lng: -64.528000, nombre: "Parada 5: Costanera / Balneario", horarios: "07:57 • 09:27 • 11:27 • 13:27 • 15:57 • 18:27 • 20:27", dias: "Lun a Vie" },
  { lat: -31.383200, lng: -64.515800, nombre: "Parada 6: Barrio Yaco", horarios: "08:04 • 09:34 • 11:34 • 13:34 • 16:04 • 18:34 • 20:34", dias: "Lun a Vie" },
  { lat: -31.379249, lng: -64.516322, nombre: "Llegada: Comuna de Estancia Vieja", horarios: "08:12 • 09:42 • 11:42 • 13:42 • 16:12 • 18:42 • 20:42", dias: "Lun a Vie" },
];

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

// Obtiene el trazado real siguiendo las calles desde OSRM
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

  // Cargar ambos recorridos reales por calles al montar
  useEffect(() => {
    obtenerRutaPorCalles(PARADAS_LINEA_1).then((pts) => setRutaCalles1(pts));
    obtenerRutaPorCalles(PARADAS_LINEA_2).then((pts) => setRutaCalles2(pts));
  }, []);

  // Animación fluida del Colectivo 1 por las calles
  useEffect(() => {
    if (rutaCalles1.length === 0) return;
    const intervalo = setInterval(() => {
      setIdx1((prev) => (prev + 1) % rutaCalles1.length);
    }, 220);
    return () => clearInterval(intervalo);
  }, [rutaCalles1]);

  // Animación fluida del Colectivo 2 por las calles (velocidad ligeramente distinta)
  useEffect(() => {
    if (rutaCalles2.length === 0) return;
    const intervalo = setInterval(() => {
      setIdx2((prev) => (prev + 1) % rutaCalles2.length);
    }, 260);
    return () => clearInterval(intervalo);
  }, [rutaCalles2]);

  // Calcular parada actual y próxima de cada unidad según su avance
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

      {/* Recorrido Línea 1 (Verde) */}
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

      {/* Recorrido Línea 2 (Azul) */}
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

      {/* Colectivo 1 */}
      <Marker position={pos1} icon={busIcon1}>
        <Popup>
          <strong>Unidad 01 - Línea Urbana 01</strong><br />
          Circuito Comuna → Costanera → Comuna
        </Popup>
      </Marker>

      {/* Colectivo 2 */}
      <Marker position={pos2} icon={busIcon2}>
        <Popup>
          <strong>Unidad 02 - Línea Urbana 02</strong><br />
          Circuito Comuna → Barrios Norte/Sur → Comuna
        </Popup>
      </Marker>
    </MapContainer>
  );
}