"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { motion } from "framer-motion";

export default function Salud() {
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMedicosActivos = async () => {
      const { data } = await supabase.from("medicos_salud").select("*").eq("activo", true).order("especialidad");
      if (data) setMedicos(data);
      setLoading(false);
    };
    fetchMedicosActivos();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-[#1a2b4b] text-white py-16 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 bg-blue-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Dispensario Comunal<br/>"Dr. Arturo U. Illia"</h1>
          <p className="text-lg md:text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            Atención médica primaria para todos los vecinos de Estancia Vieja. Conocé a nuestros profesionales y sus horarios de atención.
          </p>
          
          <a href="https://wa.me/5493541123456?text=Hola,%20quisiera%20solicitar%20un%20turno%20médico" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-xl hover:scale-105 transition-transform text-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            Solicitar Turno por WhatsApp
          </a>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-10"
        >
          <h2 className="text-3xl font-extrabold text-gray-800">Cartilla de Profesionales</h2>
          <div className="h-1 flex-1 bg-gray-200 rounded-full mt-2"></div>
        </motion.div>

        {loading ? (
          <div className="text-center py-20 text-gray-500 font-bold text-xl">Cargando cartilla médica...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {medicos.map((med, idx) => (
              <motion.div 
                key={med.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full uppercase tracking-wider mb-4 border border-blue-100">
                  {med.especialidad}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{med.nombre}</h3>
                
                <div className="space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <div className="flex gap-3">
                    <svg className="text-gray-400 shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                    <div className="text-sm text-gray-700 font-medium">{med.dias_atencion}</div>
                  </div>
                </div>
              </motion.div>
            ))}
            {medicos.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-3xl border border-gray-100">
                Aún no hay profesionales cargados en la base de datos.
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}