"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { motion } from "framer-motion";

export default function Deportes() {
  const [actividades, setActividades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActividades = async () => {
      const { data } = await supabase.from("deportes_actividades").select("*").order("disciplina");
      if (data) setActividades(data);
      setLoading(false);
    };
    fetchActividades();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-purple-800 text-white py-16 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-16 h-16 bg-purple-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Deportes y Actividades</h1>
          <p className="text-lg md:text-xl text-purple-200 max-w-2xl mx-auto">
            Fomentamos la salud y el esparcimiento. Sumate a las disciplinas deportivas que ofrecemos en Estancia Vieja para todas las edades.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        {loading ? (
          <div className="text-center py-20 text-gray-500 font-bold text-xl">Cargando cronograma deportivo...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {actividades.map((act, idx) => (
              <motion.div 
                key={act.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 transition group flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-extrabold text-gray-900 group-hover:text-purple-700 transition">{act.disciplina}</h3>
                  <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full text-center">
                    {act.categoria_edad}
                  </span>
                </div>
                
                <div className="mt-auto space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                      <svg className="text-purple-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </div>
                    <div className="text-sm font-bold text-gray-700">{act.horarios}</div>
                  </div>
                  
                  {act.profesor && (
                    <div className="flex gap-3 items-center">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                        <svg className="text-purple-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      </div>
                      <div className="text-sm font-medium text-gray-600">{act.profesor}</div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            
            {actividades.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-3xl border border-gray-100">
                Aún no hay disciplinas cargadas para la temporada actual. Proximamente se cargaran nuevas disciplinas
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}