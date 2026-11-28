"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";

// Cuando cargues más fotos en la carpeta /public, reemplazá null por "/nombre-foto.jpg"
const FOTOS_GALERIA = [
  { id: 1, titulo: "Monumento al Indio Bamba", categoria: "Turismo", imagen: "/estancia1.jpg" },
  { id: 2, titulo: "Arroyo Los Chorrillos", categoria: "Paisajes", imagen: "/estancia2.jpg" },
  { id: 3, titulo: "Senderos Serranos", categoria: "Naturaleza", imagen: null },
  { id: 4, titulo: "Atardecer en Estancia Vieja", categoria: "Paisajes", imagen: null },
  { id: 5, titulo: "Balneario Municipal", categoria: "Turismo", imagen: null },
  { id: 6, titulo: "Plaza Principal", categoria: "Comuna", imagen: null },
  { id: 7, titulo: "Flora y Fauna Autóctona", categoria: "Naturaleza", imagen: null },
  { id: 8, titulo: "Eventos y Fiestas Patronales", categoria: "Comuna", imagen: null },
  { id: 9, titulo: "Vistas Panorámicas", categoria: "Paisajes", imagen: null },
];

export default function Galeria() {
  const [fotoActiva, setFotoActiva] = useState(null);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-[#1a2b4b] text-white py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Galería de Estancia Vieja</h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Recorré en imágenes los paisajes, rincones turísticos y postales de nuestra comunidad.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-extrabold text-gray-800">Postales de la Comuna</h2>
          <a href="/" className="text-sm font-bold text-green-700 hover:underline">← Volver al inicio</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOTOS_GALERIA.map((foto, idx) => (
            <motion.div
              key={foto.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => foto.imagen && setFotoActiva(foto)}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200 group ${foto.imagen ? "cursor-pointer hover:shadow-lg transition" : ""}`}
            >
              <div className="h-64 bg-gray-100 relative flex items-center justify-center overflow-hidden">
                {foto.imagen ? (
                  <img
                    src={foto.imagen}
                    alt={foto.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400 p-6 text-center">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 opacity-60">
                      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-wider">Espacio para foto</span>
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-white/90 text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {foto.categoria}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg">{foto.titulo}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />

      {/* Visor ampliado */}
      {fotoActiva && (
        <div onClick={() => setFotoActiva(null)} className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl relative">
            <button onClick={() => setFotoActiva(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center font-bold hover:bg-black transition">✕</button>
            <img src={fotoActiva.imagen} alt={fotoActiva.titulo} className="w-full max-h-[75vh] object-contain bg-black" />
            <div className="p-5 flex justify-between items-center">
              <h3 className="font-extrabold text-gray-900 text-xl">{fotoActiva.titulo}</h3>
              <span className="text-xs font-bold bg-green-100 text-green-800 px-3 py-1 rounded-full">{fotoActiva.categoria}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}