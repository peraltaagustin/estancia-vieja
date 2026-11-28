"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { motion } from "framer-motion";

export default function Servicios() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formReclamo, setFormReclamo] = useState({ nombre: "", telefono: "", tipo_servicio: "Agua", descripcion: "" });
  const [enviando, setEnviando] = useState(false);
  const [codigoGenerado, setCodigoGenerado] = useState(null);

  useEffect(() => {
    const fetchAlertas = async () => {
      const { data } = await supabase.from("servicios_publicos").select("*").order("fecha_actualizacion", { ascending: false });
      if (data) setAlertas(data);
      setLoading(false);
    };
    fetchAlertas();
  }, []);

  const generarNumeroSeguimiento = () => {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `EV-${new Date().getFullYear()}-${random}`;
  };

  const handleReclamoSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    const numero_seguimiento = generarNumeroSeguimiento();
    const { error } = await supabase.from("reclamos").insert([{ ...formReclamo, numero_seguimiento }]);
    if (!error) {
      setCodigoGenerado(numero_seguimiento);
      setFormReclamo({ nombre: "", telefono: "", tipo_servicio: "Agua", descripcion: "" });
    } else {
      alert("Error al enviar el reclamo: " + error.message);
    }
    setEnviando(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-amber-500 text-amber-950 py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Servicios Públicos</h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Estado de la red de agua, iluminación, pagos online y gestión formal de reclamos.
          </p>
        </motion.div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        {/* 3 Botones Grandes: Agua, Luz y Reclamos */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="#" className="bg-blue-500 hover:bg-blue-600 text-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center text-center group">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mb-4 group-hover:scale-110 transition"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            <h3 className="text-2xl font-bold mb-2">Pagar Agua</h3>
            <p className="text-blue-100 text-sm font-medium">Aboná tu boleta de agua comunal online.</p>
          </a>
          <a href="#" className="bg-orange-500 hover:bg-orange-600 text-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center text-center group">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mb-4 group-hover:scale-110 transition"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            <h3 className="text-2xl font-bold mb-2">Pagar Luz</h3>
            <p className="text-orange-100 text-sm font-medium">Consultá tu deuda y pagá el servicio eléctrico.</p>
          </a>
          <a href="#formulario-reclamos" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center justify-center text-center group">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mb-4 group-hover:scale-110 transition"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <h3 className="text-2xl font-bold mb-2">Hacer un Reclamo</h3>
            <p className="text-emerald-100 text-sm font-medium">Generá un ticket formal con número de seguimiento.</p>
          </a>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-2xl font-extrabold text-gray-800 mb-8 flex items-center gap-3">
          <svg className="text-amber-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Avisos y Alertas Recientes
        </motion.h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500 font-bold">Consultando estado de los servicios...</div>
        ) : (
          <div className="space-y-4 mb-16">
            {alertas.map((alerta, idx) => (
              <motion.div key={alerta.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className={`p-6 rounded-2xl border-2 transition flex flex-col md:flex-row gap-4 items-start md:items-center ${alerta.estado === 'Activo' ? 'bg-amber-50 border-amber-200 shadow-sm' : 'bg-white border-gray-100 opacity-75'}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${alerta.estado === 'Activo' ? 'bg-amber-200 text-amber-900' : 'bg-gray-200 text-gray-700'}`}>{alerta.tipo_servicio}</span>
                    {alerta.estado === 'Resuelto' && (
                      <span className="text-green-600 text-sm font-bold flex items-center gap-1">✓ Solucionado</span>
                    )}
                  </div>
                  <h3 className={`text-lg font-bold ${alerta.estado === 'Activo' ? 'text-gray-900' : 'text-gray-600'}`}>{alerta.titulo_aviso}</h3>
                </div>
              </motion.div>
            ))}
            {alertas.length === 0 && (
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                <h3 className="text-green-800 font-bold text-lg mb-1">Todos los servicios operan con normalidad</h3>
                <p className="text-green-700">No hay alertas ni cortes registrados en este momento.</p>
              </div>
            )}
          </div>
        )}
        
        {/* Formulario de Reclamos con ID para scroll */}
        <motion.div id="formulario-reclamos" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="scroll-mt-24 bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
          <h3 className="text-3xl font-extrabold text-gray-900 mb-2">Ingresar Reclamo o Consulta</h3>
          <p className="text-gray-500 mb-8">Al enviar el formulario recibirás un número de seguimiento oficial.</p>
          
          {codigoGenerado ? (
            <div className="bg-green-50 border-2 border-green-200 text-green-900 p-8 rounded-2xl text-center">
              <p className="font-bold text-lg mb-2">✅ ¡Reclamo registrado formalmente!</p>
              <p className="text-sm text-green-700 mb-4">Guardá tu número de seguimiento para futuras consultas:</p>
              <div className="inline-block bg-white border-2 border-green-400 px-6 py-3 rounded-xl text-2xl font-black tracking-widest text-green-800 shadow-sm mb-6">
                {codigoGenerado}
              </div>
              <div>
                <button onClick={() => setCodigoGenerado(null)} className="text-sm font-bold text-green-700 underline">
                  Ingresar otro reclamo
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReclamoSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nombre y Apellido</label>
                <input type="text" required value={formReclamo.nombre} onChange={(e) => setFormReclamo({...formReclamo, nombre: e.target.value})} className="border border-gray-300 p-3 rounded-xl w-full focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Teléfono (WhatsApp)</label>
                <input type="tel" required placeholder="Ej: 3541123456" value={formReclamo.telefono} onChange={(e) => setFormReclamo({...formReclamo, telefono: e.target.value})} className="border border-gray-300 p-3 rounded-xl w-full focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Tipo de Servicio Afectado</label>
                <select value={formReclamo.tipo_servicio} onChange={(e) => setFormReclamo({...formReclamo, tipo_servicio: e.target.value})} className="border border-gray-300 p-3 rounded-xl w-full bg-white focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="Agua">Red de Agua</option>
                  <option value="Iluminación">Iluminación / Alumbrado</option>
                  <option value="Calles">Mantenimiento de Calles</option>
                  <option value="Basura">Recolección de Residuos</option>
                  <option value="Ambiente">Ambiente / Poda</option>
                  <option value="Otros">Otra consulta</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Detalle del reclamo y dirección exacta</label>
                <textarea required value={formReclamo.descripcion} onChange={(e) => setFormReclamo({...formReclamo, descripcion: e.target.value})} className="border border-gray-300 p-3 rounded-xl w-full h-32 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Describe el problema y la dirección precisa..." />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" disabled={enviando} className="bg-gray-900 hover:bg-amber-500 hover:text-amber-950 text-white font-bold py-4 px-8 rounded-xl transition w-full md:w-auto">
                  {enviando ? "Generando ticket..." : "Enviar Reclamo Formal"}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}