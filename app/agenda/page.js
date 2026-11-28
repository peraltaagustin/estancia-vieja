"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { supabase } from "../../lib/supabaseClient";
import { motion } from "framer-motion";

export default function AgendaCompleta() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eventoModal, setEventoModal] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      const { data } = await supabase
        .from("eventos")
        .select("*")
        .order("fecha_inicio", { ascending: false });
      if (data) setEventos(data);
      setLoading(false);
    };
    fetchTodos();
  }, []);

  const hoy = new Date().toISOString().split("T")[0];
  const proximos = eventos.filter((e) => e.fecha_inicio >= hoy).reverse();
  const finalizados = eventos.filter((e) => e.fecha_inicio < hoy);

  const formatearFecha = (fechaString) => {
    if (!fechaString) return { dia: "--", mes: "---" };
    const meses = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
    const partes = fechaString.split("-");
    if (partes.length !== 3) return { dia: "--", mes: "---" };
    return { dia: partes[2], mes: meses[parseInt(partes[1], 10) - 1] };
  };

  const TarjetaEvento = ({ ev, pasado = false }) => {
    const fecha = formatearFecha(ev.fecha_inicio);
    const portada = ev.imagen_url ? ev.imagen_url.split(",")[0] : null;

    return (
      <div className={`bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition ${pasado ? "opacity-75 grayscale-[30%]" : ""}`}>
        <div className="h-48 bg-gray-200 relative overflow-hidden">
          {portada && <img src={portada} alt={ev.titulo} className="w-full h-full object-cover" />}
          <div className="absolute top-4 left-4 bg-white rounded-lg p-2 text-center shadow-md min-w-[55px] leading-tight">
            <div className="text-xl font-bold text-gray-900">{fecha.dia}</div>
            <div className="text-[10px] uppercase font-extrabold text-green-700">{fecha.mes}</div>
          </div>
          {pasado && (
            <span className="absolute top-4 right-4 bg-gray-900/80 text-white text-xs font-bold px-3 py-1 rounded-full">
              Finalizado
            </span>
          )}
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="text-xs text-gray-500 mb-2 font-bold">
            🕒 {ev.hora || "Horario a confirmar"} {ev.ubicacion && `• 📍 ${ev.ubicacion}`}
          </div>
          <h3 className="text-xl font-extrabold text-gray-900 mb-2">{ev.titulo}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">{ev.descripcion}</p>
          <div className="mt-auto pt-4 border-t border-gray-100">
            <button onClick={() => setEventoModal(ev)} className="w-full text-center text-green-700 font-bold text-sm hover:underline">
              Ver más detalles →
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-green-700 text-white py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Agenda Comunal</h1>
          <p className="text-lg text-green-100 max-w-2xl mx-auto">
            Consultá todos los eventos próximos y el historial de actividades realizadas en Estancia Vieja.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-14">
        {loading ? (
          <div className="text-center py-16 text-gray-500 font-bold text-lg">Cargando agenda...</div>
        ) : (
          <>
            <div>
              <h2 className="text-3xl font-extrabold text-[#1a2b4b] mb-6">Próximos Eventos</h2>
              {proximos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {proximos.map((ev) => <TarjetaEvento key={ev.id} ev={ev} />)}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 text-center text-gray-500 border">No hay eventos próximos programados.</div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-gray-600 mb-6">Eventos Finalizados</h2>
              {finalizados.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {finalizados.map((ev) => <TarjetaEvento key={ev.id} ev={ev} pasado />)}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 text-center text-gray-400 border">Todavía no hay eventos finalizados en el historial.</div>
              )}
            </div>
          </>
        )}
      </section>

      <Footer />

      {eventoModal && (
        <div onClick={() => setEventoModal(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl p-8 md:p-10">
            <button onClick={() => setEventoModal(null)} className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full font-bold">✕</button>
            <div className="inline-block bg-green-100 text-green-800 font-bold px-3 py-1 rounded-lg text-sm mb-4">
              📅 {eventoModal.fecha_inicio} {eventoModal.hora && `• ${eventoModal.hora} hs`}
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">{eventoModal.titulo}</h2>
            <p className="text-gray-600 font-medium mb-6">📍 {eventoModal.ubicacion || "Ubicación no especificada"}</p>
            <div className="text-gray-700 whitespace-pre-wrap mb-6 leading-relaxed">{eventoModal.descripcion}</div>
            {eventoModal.imagen_url && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {eventoModal.imagen_url.split(",").filter(Boolean).map((url, idx) => (
                  <img key={idx} src={url} alt={`Imagen ${idx + 1}`} className="w-full rounded-2xl object-cover border" />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}