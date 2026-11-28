"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorDenuncias() {
  const [denuncias, setDenuncias] = useState([]);

  useEffect(() => {
    const fetchDenuncias = async () => {
      const { data } = await supabase.from("denuncias").select("*").order("created_at", { ascending: false });
      if (data) setDenuncias(data);
    };
    fetchDenuncias();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-gray-800">Denuncias de Seguridad</h2>
      <div className="space-y-4">
        {denuncias.map((d) => (
          <div key={d.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="bg-slate-900 text-white text-xs font-black px-2.5 py-1 rounded">#{d.numero_seguimiento}</span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${d.es_anonima ? "bg-purple-100 text-purple-800" : "bg-red-100 text-red-800"}`}>
                {d.es_anonima ? "🕵️ Anónima" : `👤 ${d.nombre} (${d.telefono})`}
              </span>
              <span className="text-xs font-bold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">{d.tipo_denuncia}</span>
            </div>
            <p className="text-sm font-bold text-gray-600 mb-2">📍 {d.ubicacion}</p>
            <p className="text-gray-800 bg-gray-50 p-3 rounded-xl border border-gray-100 text-sm">{d.descripcion}</p>
          </div>
        ))}
        {denuncias.length === 0 && <div className="p-8 text-center bg-white rounded-2xl border text-gray-500">No hay denuncias registradas.</div>}
      </div>
    </div>
  );
}