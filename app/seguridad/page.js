"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { supabase } from "../../lib/supabaseClient";
import { motion } from "framer-motion";

export default function Seguridad() {
  const [esAnonima, setEsAnonima] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", tipo_denuncia: "Robo / Hurto", ubicacion: "", descripcion: "" });
  const [enviando, setEnviando] = useState(false);
  const [codigoDenuncia, setCodigoDenuncia] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    const numero_seguimiento = `DEN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      numero_seguimiento,
      es_anonima: esAnonima,
      nombre: esAnonima ? "Anónimo" : form.nombre,
      telefono: esAnonima ? "No informado" : form.telefono,
      tipo_denuncia: form.tipo_denuncia,
      ubicacion: form.ubicacion,
      descripcion: form.descripcion,
    };

    const { error } = await supabase.from("denuncias").insert([payload]);
    if (!error) {
      setCodigoDenuncia(numero_seguimiento);
      setForm({ nombre: "", telefono: "", tipo_denuncia: "Robo / Hurto", ubicacion: "", descripcion: "" });
    } else {
      alert("Error al registrar denuncia: " + error.message);
    }
    setEnviando(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-red-700 text-white py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-red-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg border border-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Seguridad Ciudadana</h1>
          <p className="text-lg md:text-xl text-red-100 max-w-2xl mx-auto">
            Directorio de emergencias, guardia comunal y canal seguro para denuncias presenciales o anónimas.
          </p>
        </motion.div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-8">Teléfonos de Emergencia</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            { title: "Policía de Córdoba", subtitle: "Emergencias policiales", num: "101", bg: "bg-blue-600 hover:bg-blue-700", badge: "bg-blue-100 text-blue-700" },
            { title: "Bomberos", subtitle: "Incendios y rescates", num: "100", bg: "bg-red-600 hover:bg-red-700", badge: "bg-red-100 text-red-700" },
            { title: "Ambulancia (CEP)", subtitle: "Urgencias médicas", num: "107", bg: "bg-green-600 hover:bg-green-700", badge: "bg-green-100 text-green-700" }
          ].map((item) => (
            <div key={item.num} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className={`w-14 h-14 ${item.badge} rounded-full flex items-center justify-center mb-4 font-black text-lg`}>{item.num}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{item.subtitle}</p>
              <a href={`tel:${item.num}`} className={`w-full ${item.bg} text-white font-bold py-3 rounded-xl transition text-xl tracking-widest`}>
                Llamar {item.num}
              </a>
            </div>
          ))}
        </div>

        {/* Formulario de Denuncias / Denuncias Anónimas */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white border-2 border-red-200 rounded-3xl p-8 shadow-xl mb-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">Realizar una Denuncia</h2>
              <p className="text-gray-500 text-sm">Podés identificarte o enviar tu reporte de forma 100% anónima.</p>
            </div>
            <label className="flex items-center gap-3 bg-gray-900 text-white px-4 py-2.5 rounded-xl cursor-pointer select-none">
              <input type="checkbox" checked={esAnonima} onChange={(e) => setEsAnonima(e.target.checked)} className="w-4 h-4 accent-red-500" />
              <span className="text-sm font-bold">🕵️ Denuncia Anónima</span>
            </label>
          </div>

          {codigoDenuncia ? (
            <div className="bg-green-50 border-2 border-green-200 p-8 rounded-2xl text-center">
              <p className="font-bold text-green-900 text-lg mb-2">✅ Denuncia registrada correctamente</p>
              <p className="text-sm text-green-700 mb-4">Número de expediente asignado:</p>
              <div className="inline-block bg-white border-2 border-green-400 px-6 py-3 rounded-xl text-2xl font-black tracking-widest text-green-800 mb-4">
                {codigoDenuncia}
              </div>
              <div>
                <button onClick={() => setCodigoDenuncia(null)} className="text-sm font-bold text-green-700 underline">Realizar otra denuncia</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {!esAnonima && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Nombre y Apellido</label>
                    <input type="text" required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-red-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Teléfono de contacto</label>
                    <input type="tel" required value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-red-500" />
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Tipo de hecho</label>
                <select value={form.tipo_denuncia} onChange={(e) => setForm({ ...form, tipo_denuncia: e.target.value })} className="border border-gray-300 p-3 rounded-xl w-full bg-white outline-none focus:ring-2 focus:ring-red-500">
                  <option value="Robo / Hurto">Robo / Hurto</option>
                  <option value="Ruidos Molestos">Ruidos Molestos</option>
                  <option value="Vandalismo">Vandalismo en vía pública</option>
                  <option value="Situación Sospechosa">Situación Sospechosa</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Ubicación / Barrio</label>
                <input type="text" required placeholder="Ej: Calle Los Aromos al 200" value={form.ubicacion} onChange={(e) => setForm({ ...form, ubicacion: e.target.value })} className="border border-gray-300 p-3 rounded-xl w-full outline-none focus:ring-2 focus:ring-red-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Descripción de lo ocurrido</label>
                <textarea required value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="border border-gray-300 p-3 rounded-xl w-full h-28 outline-none focus:ring-2 focus:ring-red-500" placeholder="Detallá lo sucedido..." />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" disabled={enviando} className="bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-8 rounded-xl transition w-full md:w-auto">
                  {enviando ? "Registrando..." : esAnonima ? "Enviar Denuncia Anónima" : "Enviar Denuncia"}
                </button>
              </div>
            </form>
          )}
        </motion.div>

        {/* Guardia Comunal */}
        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm grid md:grid-cols-2">
          <div className="p-8 md:border-r border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Guardia Comunal</h3>
            <p className="text-gray-600 mb-6">Asistencia primaria, reclamos urgentes en vía pública o desvíos de tránsito.</p>
            <a href="tel:03541208577" className="inline-flex items-center justify-center w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition text-lg">
              📞 (3541) 208577
            </a>
          </div>
          <div className="bg-green-50 p-8 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-green-900 mb-2">Red de Vecinos Alerta</h3>
            <p className="text-green-800 mb-6">Sumate al grupo de WhatsApp oficial de seguridad comunal.</p>
            <a href="#" className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition text-lg shadow-sm">
              💬 Unirme al Grupo
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}