"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorMedicos() {
  const [medicos, setMedicos] = useState([]);
  const [form, setForm] = useState({ nombre: "", especialidad: "", dias_atencion: "", activo: true });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => { fetchMedicos(); }, []);

  const fetchMedicos = async () => {
    const { data, error } = await supabase.from("medicos_salud").select("*").order("nombre");
    if (data) setMedicos(data);
    if (error) console.error("Error al cargar médicos:", error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editandoId) {
      const { error } = await supabase.from("medicos_salud").update(form).eq("id", editandoId);
      if (!error) {
        setEditandoId(null);
        setForm({ nombre: "", especialidad: "", dias_atencion: "", activo: true });
        fetchMedicos();
      } else {
        alert("Error al actualizar el profesional: " + error.message);
      }
    } else {
      const { error } = await supabase.from("medicos_salud").insert([form]);
      if (!error) {
        setForm({ nombre: "", especialidad: "", dias_atencion: "", activo: true });
        fetchMedicos();
      } else {
        alert("Error al guardar el profesional: " + error.message);
      }
    }
  };

  const iniciarEdicion = (medico) => {
    setEditandoId(medico.id);
    setForm({ 
      nombre: medico.nombre || "", 
      especialidad: medico.especialidad || "", 
      dias_atencion: medico.dias_atencion || "", 
      activo: medico.activo !== false // Por defecto true si es null
    });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setForm({ nombre: "", especialidad: "", dias_atencion: "", activo: true });
  };

  const eliminarMedico = async (id) => {
    if(confirm("¿Estás seguro de eliminar a este profesional? Esta acción no se puede deshacer.")) {
      await supabase.from("medicos_salud").delete().eq("id", id);
      fetchMedicos();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-extrabold text-gray-800">Directorio de Salud</h2>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-lg mb-4 text-blue-800">
          {editandoId ? "✏️ Editando Profesional" : "➕ Registrar Nuevo Profesional"}
        </h3>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Nombre Completo</label>
            <input type="text" placeholder="Ej: Dr. Pérez" required value={form.nombre} onChange={(e) => setForm({...form, nombre: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Especialidad</label>
            <input type="text" placeholder="Ej: Pediatría" required value={form.especialidad} onChange={(e) => setForm({...form, especialidad: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Días y Horarios de Atención</label>
            <input type="text" placeholder="Ej: Lunes, Miércoles y Viernes de 08:00 a 12:00 hs" value={form.dias_atencion} onChange={(e) => setForm({...form, dias_atencion: e.target.value})} className="border p-3 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="md:col-span-2 flex items-center gap-2 mt-2">
            <input type="checkbox" id="activo" checked={form.activo} onChange={(e) => setForm({...form, activo: e.target.checked})} className="w-5 h-5 text-blue-600 rounded" />
            <label htmlFor="activo" className="font-bold text-gray-700 cursor-pointer">Profesional Activo (Visible en la web)</label>
          </div>
          
          <div className="md:col-span-2 flex gap-3 justify-end mt-4">
            {editandoId && (
              <button type="button" onClick={cancelarEdicion} className="bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-xl hover:bg-gray-300 transition">
                Cancelar
              </button>
            )}
            <button type="submit" className={`${editandoId ? "bg-amber-500 hover:bg-amber-600" : "bg-blue-600 hover:bg-blue-700"} text-white font-bold py-3 px-8 rounded-xl transition shadow-sm`}>
              {editandoId ? "Guardar Cambios" : "Registrar Médico"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 font-bold text-gray-600">Profesional</th>
                <th className="p-4 font-bold text-gray-600">Días y Horarios</th>
                <th className="p-4 font-bold text-gray-600">Estado</th>
                <th className="p-4 font-bold text-gray-600 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {medicos.map((med) => (
                <tr key={med.id} className={`border-b last:border-0 transition ${!med.activo ? 'bg-red-50 opacity-75' : 'hover:bg-gray-50'}`}>
                  <td className="p-4">
                    <div className="font-bold text-gray-900">{med.nombre}</div>
                    <div className="text-sm text-blue-600 font-medium">{med.especialidad}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-700">{med.dias_atencion || "No especificado"}</div>
                  </td>
                  <td className="p-4">
                    {med.activo ? 
                      <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">Activo</span> : 
                      <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full">Inactivo</span>
                    }
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <button onClick={() => iniciarEdicion(med)} className="text-amber-500 font-bold hover:underline">Editar</button>
                    <button onClick={() => eliminarMedico(med.id)} className="text-red-500 font-bold hover:underline">Eliminar</button>
                  </td>
                </tr>
              ))}
              {medicos.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-500">
                    No hay profesionales registrados. Completa el formulario para agregar uno.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}