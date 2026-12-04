"use client";
import { useState, useCallback } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { PARADAS_LINEA_1, PARADAS_LINEA_2 } from "../../components/MapaTransporte";

const MapaTransporte = dynamic(() => import("../../components/MapaTransporte"), { ssr: false });

export default function Transporte() {
  const [unidad1, setUnidad1] = useState({
    actual: PARADAS_LINEA_1[0],
    proxima: PARADAS_LINEA_1[1],
  });
  const [unidad2, setUnidad2] = useState({
    actual: PARADAS_LINEA_2[0],
    proxima: PARADAS_LINEA_2[1],
  });
  const [tabActiva, setTabActiva] = useState("linea1");

  const handleActualizarUnidades = useCallback((estado1, estado2) => {
    setUnidad1((prev) => (prev.actual.nombre === estado1.actual.nombre ? prev : estado1));
    setUnidad2((prev) => (prev.actual.nombre === estado2.actual.nombre ? prev : estado2));
  }, []);

  const paradasMostrar = tabActiva === "linea1" ? PARADAS_LINEA_1 : PARADAS_LINEA_2;

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-teal-700 text-white py-14 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-teal-500/40 border border-teal-300/40 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2.5 h-2.5 bg-green-300 rounded-full animate-pulse"></span>
            Simulación GPS en Vivo • 2 Unidades Activas
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Transporte Comunal</h1>
          <p className="text-lg text-teal-100 max-w-2xl mx-auto">
            Seguí el recorrido real por las calles de nuestras dos líneas urbanas y consultá las paradas y horarios.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-12">
        {/* Mapa + Tarjetas en vivo */}
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3 flex flex-col">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden h-[480px]">
              <MapaTransporte onActualizarUnidades={handleActualizarUnidades} />
            </div>
          </div>

          <div className="lg:w-1/3 flex flex-col gap-5">
            {/* Unidad 01 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-teal-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                  🚌 Línea Urbana 01
                </span>
                <span className="text-xs font-bold text-green-600">● En servicio</span>
              </div>
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-100">
                  <p className="text-[11px] font-bold text-teal-700 uppercase">Ubicación actual</p>
                  <p className="text-sm font-extrabold text-gray-900 mt-0.5">{unidad1.actual.nombre}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                  <p className="text-[11px] font-bold text-gray-500 uppercase">Próxima parada</p>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">📍 {unidad1.proxima.nombre}</p>
                </div>
              </div>
            </div>

            {/* Unidad 02 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-blue-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                  🚌 Línea Urbana 02
                </span>
                <span className="text-xs font-bold text-green-600">● En servicio</span>
              </div>
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100">
                  <p className="text-[11px] font-bold text-blue-700 uppercase">Ubicación actual</p>
                  <p className="text-sm font-extrabold text-gray-900 mt-0.5">{unidad2.actual.nombre}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                  <p className="text-[11px] font-bold text-gray-500 uppercase">Próxima parada</p>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">📍 {unidad2.proxima.nombre}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Paradas, Horarios y Días de Servicio */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#1a2b4b]">Paradas, Horarios y Días de Servicio</h2>
              <p className="text-sm text-gray-500 mt-1">Seleccioná una línea para consultar el cronograma completo de pasadas.</p>
            </div>

            <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit">
              <button
                onClick={() => setTabActiva("linea1")}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                  tabActiva === "linea1"
                    ? "bg-teal-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Línea 01 (Verde)
              </button>
              <button
                onClick={() => setTabActiva("linea2")}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                  tabActiva === "linea2"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Línea 02 (Azul)
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                  <th className="py-3.5 px-4">Orden</th>
                  <th className="py-3.5 px-4">Parada</th>
                  <th className="py-3.5 px-4">Horarios estimados</th>
                  <th className="py-3.5 px-4">Días de servicio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {paradasMostrar.map((parada, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/80 transition">
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold text-white ${
                          tabActiva === "linea1" ? "bg-teal-600" : "bg-blue-600"
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-gray-900">{parada.nombre}</td>
                    <td className="py-4 px-4 text-gray-600 font-medium">{parada.horarios}</td>
                    <td className="py-4 px-4">
                      <span className="inline-block bg-gray-100 text-gray-800 text-xs font-bold px-3 py-1 rounded-full">
                        {parada.dias}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}