"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorDeportes() {
  const [actividades, setActividades] = useState([]);
  const [form, setForm] = useState({ disciplina: "", categoria_edad: "", horarios: "", profesor: "" });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => { fetchActividades(); }, []);

  const fetchActividades = async () => {
    const { data, error } = await supabase.from("deportes_actividades").select("*").order("disciplina");
    if (data) setActividades(data);
    if (error) console.error("Error al cargar deportes:", error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editandoId) {
      const { error } = await supabase.from("deportes_actividades").update(form).eq("id", editandoId);
      if (!error) { setEditandoId(null); resetForm(); fetchActividades(); }
      else alert("Error: " + error.message);
    } else {
      const { error } = await supabase.from("deportes_actividades").insert([form]);
      if (!error) { resetForm(); fetchActividades(); }
      else alert("Error: " + error.message);
    }
  };

  const resetForm = () => setForm({ disciplina: "", categoria_edad: "", horarios: "", profesor: "" });

  const iniciarEdicion = (act) => {
    setEditandoId(act.id);
    setForm({ 
      disciplina: act.disciplina || "", 
      categoria_edad: act.categoria_edad || "", 
      horarios: act.horarios || "", 
      profesor: act.profesor || "" 
    });
  };

  const eliminarActividad = async (id) => {
    if(confirm("¿Eliminar esta disciplina deportiva?")) {
      await supabase.from("deportes_actividades").delete().eq("id", id);
      fetchActividades();
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-extrabold text-gray-800">Gestor de Deportes y Actividades</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-lg mb-4 text-purple-800">{editandoId ? "✏️ Editando Disciplina" : "➕ Nueva Disciplina"}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Disciplina</label>
            <input type="text" placeholder="Ej: Fútbol, Vóley, Yoga..." required value={form.disciplina} onChange={(e) => setForm({...form, disciplina: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Profesor / Encargado</label>
            <input type="text" placeholder="Ej: Prof. Juan Pérez" value={form.profesor} onChange={(e) => setForm({...form, profesor: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Categoría / Edad</label>
            <input type="text" placeholder="Ej: Infantiles (6 a 12 años)" required value={form.categoria_edad} onChange={(e) => setForm({...form, categoria_edad: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Días y Horarios</label>
            <input type="text" placeholder="Ej: Mar y Jue - 18:00 a 19:30 hs" required value={form.horarios} onChange={(e) => setForm({...form, horarios: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          
          <div className="md:col-span-2 flex gap-3 justify-end mt-2">
            {editandoId && <button type="button" onClick={() => {setEditandoId(null); resetForm();}} className="bg-gray-200 font-bold py-3 px-6 rounded-xl transition hover:bg-gray-300">Cancelar</button>}
            <button type="submit" className="bg-purple-600 text-white font-bold py-3 px-8 rounded-xl transition shadow-sm hover:bg-purple-700">{editandoId ? "Guardar Cambios" : "Registrar Actividad"}</button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-bold text-gray-600">Disciplina y Categoría</th>
              <th className="p-4 font-bold text-gray-600">Horarios y Profesor</th>
              <th className="p-4 font-bold text-gray-600 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {actividades.map((act) => (
              <tr key={act.id} className="border-b last:border-0 hover:bg-gray-50 transition">
                <td className="p-4">
                  <div className="font-bold text-purple-700 text-lg">{act.disciplina}</div>
                  <div className="text-sm font-medium text-gray-600 bg-gray-100 inline-block px-2 py-1 rounded-md mt-1">{act.categoria_edad}</div>
                </td>
                <td className="p-4">
                  <div className="text-gray-900 font-medium flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {act.horarios}
                  </div>
                  {act.profesor && <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    {act.profesor}
                  </div>}
                </td>
                <td className="p-4 text-right space-x-3">
                  <button onClick={() => iniciarEdicion(act)} className="text-amber-500 font-bold hover:underline">Editar</button>
                  <button onClick={() => eliminarActividad(act.id)} className="text-red-500 font-bold hover:underline">Eliminar</button>
                </td>
              </tr>
            ))}
            {actividades.length === 0 && <tr><td colSpan="3" className="p-8 text-center text-gray-500">No hay disciplinas deportivas registradas.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}