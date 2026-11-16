"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Servicios() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlertas = async () => {
      // Traemos las alertas ordenadas por fecha
      const { data } = await supabase.from("servicios_publicos").select("*").order("fecha_actualizacion", { ascending: false });
      if (data) setAlertas(data);
      setLoading(false);
    };
    fetchAlertas();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Cabecera Ámbar */}
      <section className="bg-amber-500 text-amber-950 py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Servicios Públicos</h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Estado de la red de agua, iluminación y mantenimiento comunal. Mantenete informado sobre cortes programados o trabajos en tu zona.
          </p>
        </div>
      </section>

      {/* Tablero de Estado de Servicios */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-8 flex items-center gap-3">
          <svg className="text-amber-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Avisos y Alertas Recientes
        </h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500 font-bold">Consultando estado de los servicios...</div>
        ) : (
          <div className="space-y-4">
            {alertas.map((alerta) => (
              <div key={alerta.id} className={`p-6 rounded-2xl border-2 transition flex flex-col md:flex-row gap-4 items-start md:items-center ${
                alerta.estado === 'Activo' 
                  ? 'bg-amber-50 border-amber-200 shadow-sm' 
                  : 'bg-white border-gray-100 opacity-75'
              }`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      alerta.estado === 'Activo' ? 'bg-amber-200 text-amber-900' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {alerta.tipo_servicio}
                    </span>
                    {alerta.estado === 'Resuelto' && (
                      <span className="text-green-600 text-sm font-bold flex items-center gap-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                        Solucionado
                      </span>
                    )}
                  </div>
                  <h3 className={`text-lg font-bold ${alerta.estado === 'Activo' ? 'text-gray-900' : 'text-gray-600'}`}>
                    {alerta.titulo_aviso}
                  </h3>
                </div>
              </div>
            ))}

            {alertas.length === 0 && (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 className="text-green-800 font-bold text-lg mb-1">Todos los servicios operan con normalidad</h3>
                <p className="text-green-700">No hay alertas ni cortes registrados en este momento en Estancia Vieja.</p>
              </div>
            )}
          </div>
        )}
        
        {/* Contacto Reclamos */}
        <div className="mt-12 bg-gray-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-bold mb-2">¿Tenés un reclamo?</h3>
            <p className="text-gray-300">Comunicate con nuestra guardia comunal para reportar luminarias rotas o pérdidas de agua.</p>
          </div>
          <a href="tel:03541208577" className="bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold py-3 px-8 rounded-xl transition shrink-0 whitespace-nowrap">
            Llamar a la Guardia
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}