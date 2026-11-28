"use client";
import { useState, useCallback } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const MapaTransporte = dynamic(() => import("../../components/MapaTransporte"), { ssr: false });

export default function Transporte() {
  const [paradaActual, setParadaActual] = useState({ nombre: "Salida: Comuna de Estancia Vieja" });
  const [proximaParada, setProximaParada] = useState({ nombre: "Parada 2: Plaza / Dispensario" });

  const handleCambioParada = useCallback((actual, proxima) => {
    setParadaActual(actual);
    setProximaParada(proxima);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-teal-700 text-white py-14 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-teal-500/40 border border-teal-300/40 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2.5 h-2.5 bg-green-300 rounded-full animate-pulse"></span>
            Simulación GPS en Vivo
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Transporte Comunal</h1>
          <p className="text-lg text-teal-100 max-w-2xl mx-auto">
            Circuito diario: Comuna → Monumento al Indio Bamba → Comuna.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 flex flex-col">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden h-[460px]">
            <MapaTransporte onCambioParada={handleCambioParada} />
          </div>
        </div>

        <div className="lg:w-1/3 flex flex-col gap-4">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                Línea Urbana 01
              </span>
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                ● En servicio
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100">
                <p className="text-xs font-bold text-teal-700 uppercase">Ubicación actual</p>
                <p className="text-lg font-extrabold text-gray-900 mt-1">🚌 {paradaActual.nombre}</p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase">Próxima parada (est. 3 min)</p>
                <p className="text-base font-bold text-gray-800 mt-1">📍 {proximaParada.nombre}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}