"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorResiduos() {
  const [zonas, setZonas] = useState([]);
  const [form, setForm] = useState({ barrio: "", dia_semana: "", color_hex: "#22c55e", coordenadas_poligono: "" });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => { fetchZonas(); }, []);

  const fetchZonas = async () => {
    const { data, error } = await supabase.from("recoleccion_residuos").select("*").order("barrio");
    if (data) setZonas(data);
    if (error) console.error("Error al cargar zonas:", error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editandoId) {
      const { error } = await supabase.from("recoleccion_residuos").update(form).eq("id", editandoId);
      if (!error) { setEditandoId(null); resetForm(); fetchZonas(); }
      else alert("Error: " + error.message);
    } else {
      const { error } = await supabase.from("recoleccion_residuos").insert([form]);
      if (!error) { resetForm(); fetchZonas(); }
      else alert("Error: " + error.message);
    }
  };

  const resetForm = () => setForm({ barrio: "", dia_semana: "", color_hex: "#22c55e", coordenadas_poligono: "" });

  const iniciarEdicion = (zona) => {
    setEditandoId(zona.id);
    setForm({ 
      barrio: zona.barrio || "", 
      dia_semana: zona.dia_semana || "", 
      color_hex: zona.color_hex || "#22c55e", 
      coordenadas_poligono: typeof zona.coordenadas_poligono === 'string' ? zona.coordenadas_poligono : JSON.stringify(zona.coordenadas_poligono) || ""
    });
  };

  const eliminarZona = async (id) => {
    if(confirm("¿Eliminar esta zona de recolección?")) {
      await supabase.from("recoleccion_residuos").delete().eq("id", id);
      fetchZonas();
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-extrabold text-gray-800">Gestor de Recolección de Residuos</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-lg mb-4 text-green-800">{editandoId ? "✏️ Editando Zona" : "➕ Nueva Zona"}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Barrio o Sector</label>
            <input type="text" placeholder="Ej: B° Centro" required value={form.barrio} onChange={(e) => setForm({...form, barrio: e.target.value})} className="border p-3 rounded-xl w-full" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Color en el Mapa</label>
            <div className="flex items-center gap-2">
              <input type="color" value={form.color_hex} onChange={(e) => setForm({...form, color_hex: e.target.value})} className="h-12 w-12 rounded cursor-pointer border-0 p-0" />
              <input type="text" value={form.color_hex} onChange={(e) => setForm({...form, color_hex: e.target.value})} className="border p-3 rounded-xl w-full uppercase" />
            </div>
          </div>
          <div className="md:col-span-3">
            <label className="block text-sm font-bold text-gray-700 mb-1">Días y Horarios</label>
            <input type="text" placeholder="Ej: Lunes, Miércoles y Viernes por la mañana" required value={form.dia_semana} onChange={(e) => setForm({...form, dia_semana: e.target.value})} className="border p-3 rounded-xl w-full" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-sm font-bold text-gray-700 mb-1">Coordenadas del Polígono (JSON) - Opcional para el mapa interactivo</label>
            <textarea placeholder="[[lat, lng], [lat, lng]]" value={form.coordenadas_poligono} onChange={(e) => setForm({...form, coordenadas_poligono: e.target.value})} className="border p-3 rounded-xl w-full h-24 font-mono text-sm" />
          </div>
          
          <div className="md:col-span-3 flex gap-3 justify-end mt-2">
            {editandoId && <button type="button" onClick={() => {setEditandoId(null); resetForm();}} className="bg-gray-200 font-bold py-3 px-6 rounded-xl">Cancelar</button>}
            <button type="submit" className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl">{editandoId ? "Guardar" : "Registrar Zona"}</button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {zonas.map((zona) => (
          <div key={zona.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: zona.color_hex }}></div>
              <h4 className="font-bold text-lg text-gray-900">{zona.barrio}</h4>
            </div>
            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <span className="font-semibold block mb-1">Recolección:</span>
              {zona.dia_semana}
            </div>
            <div className="flex justify-end gap-3 mt-auto pt-2">
              <button onClick={() => iniciarEdicion(zona)} className="text-amber-500 font-bold text-sm hover:underline">Editar</button>
              <button onClick={() => eliminarZona(zona.id)} className="text-red-500 font-bold text-sm hover:underline">Eliminar</button>
            </div>
          </div>
        ))}
        {zonas.length === 0 && <div className="col-span-full p-8 text-center text-gray-500">No hay zonas de recolección registradas.</div>}
      </div>
    </div>
  );
}