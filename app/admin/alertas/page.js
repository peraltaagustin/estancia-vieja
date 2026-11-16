"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorAlertas() {
  const [alertas, setAlertas] = useState([]);
  const [form, setForm] = useState({ tipo_servicio: "Agua", titulo_aviso: "", estado: "Activo" });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => { fetchAlertas(); }, []);

  const fetchAlertas = async () => {
    const { data, error } = await supabase.from("servicios_publicos").select("*").order("fecha_actualizacion", { ascending: false });
    if (data) setAlertas(data);
    if (error) console.error("Error al cargar:", error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Solución al Error 400: Enviamos la fecha generada desde el frontend
    const payload = {
      tipo_servicio: form.tipo_servicio,
      titulo_aviso: form.titulo_aviso,
      estado: form.estado,
      fecha_actualizacion: new Date().toISOString() 
    };

    if (editandoId) {
      const { error } = await supabase.from("servicios_publicos").update(payload).eq("id", editandoId);
      if (!error) { setEditandoId(null); resetForm(); fetchAlertas(); }
      else alert("Error al actualizar: " + error.message);
    } else {
      const { error } = await supabase.from("servicios_publicos").insert([payload]);
      if (!error) { resetForm(); fetchAlertas(); }
      else alert("Error al guardar: " + error.message);
    }
  };

  const resetForm = () => setForm({ tipo_servicio: "Agua", titulo_aviso: "", estado: "Activo" });

  const iniciarEdicion = (alerta) => {
    setEditandoId(alerta.id);
    setForm({ tipo_servicio: alerta.tipo_servicio || "Agua", titulo_aviso: alerta.titulo_aviso || "", estado: alerta.estado || "Activo" });
  };

  const eliminarAlerta = async (id) => {
    if(confirm("¿Eliminar alerta definitivamente?")) {
      await supabase.from("servicios_publicos").delete().eq("id", id);
      fetchAlertas();
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-extrabold text-gray-800">Alertas de Servicios Públicos</h2>
      <div className="bg-yellow-50 p-6 rounded-2xl shadow-sm border border-yellow-200">
        <h3 className="font-bold text-yellow-800 mb-4">{editandoId ? "✏️ Editando Alerta" : "⚠️ Nueva Alerta"}</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            <select value={form.tipo_servicio} onChange={(e) => setForm({...form, tipo_servicio: e.target.value})} className="border p-3 rounded-xl w-full md:w-1/4 outline-none focus:ring-2 focus:ring-yellow-500">
              <option value="Agua">Agua</option>
              <option value="Luz">Luz</option>
              <option value="Mantenimiento">Mantenimiento</option>
            </select>
            <input type="text" placeholder="Detalle del aviso..." required value={form.titulo_aviso} onChange={(e) => setForm({...form, titulo_aviso: e.target.value})} className="border p-3 rounded-xl w-full md:w-2/4 outline-none focus:ring-2 focus:ring-yellow-500" />
            <select value={form.estado} onChange={(e) => setForm({...form, estado: e.target.value})} className="border p-3 rounded-xl w-full md:w-1/4 outline-none focus:ring-2 focus:ring-yellow-500">
              <option value="Activo">Activo</option>
              <option value="Resuelto">Resuelto</option>
            </select>
          </div>
          <div className="flex gap-3 mt-2">
            <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 font-bold py-3 px-8 rounded-xl transition">{editandoId ? "Guardar Cambios" : "Publicar Alerta"}</button>
            {editandoId && <button type="button" onClick={() => {setEditandoId(null); resetForm();}} className="bg-white border font-bold py-3 px-6 rounded-xl hover:bg-gray-50 transition">Cancelar</button>}
          </div>
        </form>
      </div>

      <div className="space-y-4">
        {alertas.map((alerta) => (
          <div key={alerta.id} className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between items-center gap-4 ${alerta.estado === 'Resuelto' ? 'bg-gray-50 opacity-60' : 'bg-white'}`}>
            <div className="flex items-center gap-4 w-full">
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase">{alerta.tipo_servicio}</span>
              <p className="font-medium text-gray-700 flex-1">{alerta.titulo_aviso}</p>
              <span className="text-xs font-bold text-gray-400">({alerta.estado})</span>
            </div>
            <div className="flex gap-4 shrink-0">
              <button onClick={() => iniciarEdicion(alerta)} className="text-amber-500 font-bold text-sm hover:underline">Editar</button>
              <button onClick={() => eliminarAlerta(alerta.id)} className="text-red-500 font-bold text-sm hover:underline">Eliminar</button>
            </div>
          </div>
        ))}
        {alertas.length === 0 && <div className="p-8 text-center bg-white rounded-2xl border text-gray-500">No hay alertas registradas.</div>}
      </div>
    </div>
  );
}