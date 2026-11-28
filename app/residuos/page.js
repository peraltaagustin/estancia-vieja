"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const MapaResiduos = dynamic(() => import("../../components/MapaResiduos"), { ssr: false });

export default function Residuos() {
  const [zonas, setZonas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchZonas = async () => {
      const { data } = await supabase.from("recoleccion_residuos").select("*").order("barrio");
      if (data) setZonas(data);
      setLoading(false);
    };
    fetchZonas();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-green-700 text-white py-16 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 bg-green-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Gestión de Residuos</h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Mantenemos Estancia Vieja limpia entre todos. Consultá los días y horarios de recolección correspondientes a tu barrio.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full flex flex-col lg:flex-row gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-2/3 flex flex-col"
        >
          <h2 className="text-2xl font-extrabold text-gray-800 mb-6">Mapa de Recolección</h2>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 flex-1 min-h-[400px] relative overflow-hidden">
             {!loading && <MapaResiduos zonas={zonas} />}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/3 flex flex-col"
        >
          <h2 className="text-2xl font-extrabold text-gray-800 mb-6">Cronograma por Zonas</h2>
          {loading ? (
            <div className="p-8 text-center text-gray-500 font-bold">Cargando cronograma...</div>
          ) : (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1">
              <div className="space-y-4">
                {zonas.map((zona, idx) => (
                  <motion.div 
                    key={zona.id} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-5 h-5 rounded-full shadow-sm shrink-0 border border-black/10" style={{ backgroundColor: zona.color_hex }}></div>
                      <h3 className="font-bold text-gray-900 text-lg">{zona.barrio}</h3>
                    </div>
                    <div className="pl-8">
                      <p className="text-gray-600 text-sm font-medium bg-white px-3 py-2 rounded-lg border border-gray-200">
                        {zona.dia_semana}
                      </p>
                    </div>
                  </motion.div>
                ))}
                {zonas.length === 0 && <p className="text-gray-500 text-center py-4">No hay información disponible.</p>}
              </div>
            </div>
          )}
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}