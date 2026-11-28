"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorEventos() {
  const [eventos, setEventos] = useState([]);
  const [form, setForm] = useState({ titulo: "", descripcion: "", fecha_inicio: "", hora: "", ubicacion: "", destacado: false, imagen_url: "" });
  const [archivosImagen, setArchivosImagen] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => { fetchEventos(); }, []);

  const fetchEventos = async () => {
    const { data } = await supabase.from("eventos").select("*").order("fecha_inicio", { ascending: true });
    if (data) setEventos(data);
  };

  const handleImagenChange = (e) => {
    if (e.target.files) {
      setArchivosImagen(Array.from(e.target.files));
    }
  };

  const subirImagenesASupabase = async () => {
    if (archivosImagen.length === 0) return form.imagen_url;
    const urlsNuevas = [];

    for (const archivo of archivosImagen) {
      const fileExt = archivo.name.split('.').pop().toLowerCase();
      const fileName = `evento-${Date.now()}-${Math.floor(Math.random() * 10000)}.${fileExt}`;

      const { error } = await supabase.storage
        .from('imagenes_eventos')
        .upload(fileName, archivo, { cacheControl: '3600', upsert: false });

      if (error) {
        throw new Error(`No se pudo subir "${archivo.name}": ${error.message}`);
      }

      const { data } = supabase.storage.from('imagenes_eventos').getPublicUrl(fileName);
      if (data?.publicUrl) {
        urlsNuevas.push(data.publicUrl);
      }
    }

    const existentes = form.imagen_url ? form.imagen_url.split(',').filter(Boolean) : [];
    return [...existentes, ...urlsNuevas].join(',');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubiendo(true);

    try {
      const urlFinal = await subirImagenesASupabase();
      const eventoData = { ...form, imagen_url: urlFinal };

      if (editandoId) {
        const { error } = await supabase.from("eventos").update(eventoData).eq("id", editandoId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("eventos").insert([eventoData]);
        if (error) throw error;
      }
      resetForm();
      fetchEventos();
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setSubiendo(false);
    }
  };

  const resetForm = () => {
    setForm({ titulo: "", descripcion: "", fecha_inicio: "", hora: "", ubicacion: "", destacado: false, imagen_url: "" });
    setArchivosImagen([]);
    setEditandoId(null);
    const fileInput = document.getElementById('imagen_upload');
    if (fileInput) fileInput.value = '';
  };

  const iniciarEdicion = (evento) => {
    setEditandoId(evento.id);
    setForm({
      titulo: evento.titulo || "",
      descripcion: evento.descripcion || "",
      fecha_inicio: evento.fecha_inicio || "",
      hora: evento.hora || "",
      ubicacion: evento.ubicacion || "",
      destacado: evento.destacado || false,
      imagen_url: evento.imagen_url || ""
    });
    setArchivosImagen([]);
  };

  const eliminarEvento = async (id) => {
    if (confirm("¿Eliminar este evento?")) {
      await supabase.from("eventos").delete().eq("id", id);
      fetchEventos();
    }
  };

  const vaciarImagenes = () => setForm({ ...form, imagen_url: "" });

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-extrabold text-gray-800">Gestor de Eventos</h2>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Título</label>
            <input type="text" required value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} className="border p-3 rounded-xl w-full" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Fecha</label>
            <input type="date" required value={form.fecha_inicio} onChange={(e) => setForm({ ...form, fecha_inicio: e.target.value })} className="border p-3 rounded-xl w-full" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Hora</label>
            <input type="time" value={form.hora} onChange={(e) => setForm({ ...form, hora: e.target.value })} className="border p-3 rounded-xl w-full" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Ubicación</label>
            <input type="text" value={form.ubicacion} onChange={(e) => setForm({ ...form, ubicacion: e.target.value })} className="border p-3 rounded-xl w-full" />
          </div>

          <div className="md:col-span-2 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="block text-sm font-bold text-gray-700 mb-2">Imágenes del Evento (Puedes seleccionar varias)</label>
            {form.imagen_url && (
              <div className="mb-3">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {form.imagen_url.split(',').filter(Boolean).map((url, i) => (
                    <img key={i} src={url} alt="Vista previa" className="h-16 w-16 rounded object-cover border shrink-0" />
                  ))}
                </div>
                <button type="button" onClick={vaciarImagenes} className="text-xs text-red-500 font-bold hover:underline">Borrar imágenes actuales</button>
              </div>
            )}
            <input id="imagen_upload" type="file" multiple accept="image/*" onChange={handleImagenChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 cursor-pointer" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-1">Descripción</label>
            <textarea required value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="border p-3 rounded-xl w-full h-24" />
          </div>
          <div className="md:col-span-2 flex items-center gap-2 mt-2">
            <input type="checkbox" checked={form.destacado} onChange={(e) => setForm({ ...form, destacado: e.target.checked })} className="w-5 h-5" />
            <label className="font-bold text-gray-700">Evento Destacado (Mostrar en inicio)</label>
          </div>

          <div className="md:col-span-2 flex gap-3 justify-end mt-4 pt-4 border-t border-gray-100">
            {editandoId && <button type="button" onClick={resetForm} disabled={subiendo} className="bg-gray-200 font-bold py-3 px-6 rounded-xl">Cancelar</button>}
            <button type="submit" disabled={subiendo} className="bg-green-700 text-white font-bold py-3 px-8 rounded-xl disabled:opacity-50">
              {subiendo ? "Subiendo imágenes..." : (editandoId ? "Guardar Cambios" : "Publicar")}
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        {eventos.map((ev) => (
          <div key={ev.id} className="bg-white p-4 rounded-xl border flex justify-between items-center gap-4">
            <div className="flex gap-4 items-center flex-1">
              {ev.imagen_url ? (
                <img src={ev.imagen_url.split(',')[0]} alt={ev.titulo} className="w-16 h-16 rounded-lg object-cover" />
              ) : (
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400">Sin img</div>
              )}
              <div>
                <h4 className="font-bold text-lg">{ev.titulo} {ev.destacado && "⭐"}</h4>
                <p className="text-sm text-gray-500">{ev.fecha_inicio} • {ev.hora || 'Sin hora'}</p>
              </div>
            </div>
            <div className="flex gap-3 shrink-0">
              <button onClick={() => iniciarEdicion(ev)} className="text-amber-600 font-bold hover:underline">Editar</button>
              <button onClick={() => eliminarEvento(ev.id)} className="text-red-600 font-bold hover:underline">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}