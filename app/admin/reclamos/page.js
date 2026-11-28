"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function GestorReclamos() {
  const [reclamos, setReclamos] = useState([]);
  
  useEffect(() => { fetchReclamos(); }, []);

  const fetchReclamos = async () => {
    const { data } = await supabase.from("reclamos").select("*").order("created_at", { ascending: false });
    if (data) setReclamos(data);
  };

  // Función nativa para arrastrar la tarjeta
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("reclamoId", id);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necesario para permitir soltar (drop)
  };

  // Función al soltar la tarjeta en una nueva columna
  const handleDrop = async (e, nuevoEstado) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("reclamoId");
    
    // Actualizar visualmente al instante
    setReclamos(prev => prev.map(r => r.id === id ? { ...r, estado: nuevoEstado } : r));
    
    // Guardar en Supabase
    await supabase.from("reclamos").update({ estado: nuevoEstado }).eq("id", id);
  };

  // Cambiar la prioridad desde el select de la tarjeta
  const cambiarPrioridad = async (id, nuevaPrioridad) => {
    setReclamos(prev => prev.map(r => r.id === id ? { ...r, prioridad: nuevaPrioridad } : r));
    await supabase.from("reclamos").update({ prioridad: nuevaPrioridad }).eq("id", id);
  };

  // Generar link de respuesta rápida de WhatsApp
  const generarWhatsApp = (reclamo, tipoRespuesta) => {
    const ticket = reclamo.numero_seguimiento ? ` (Ticket #${reclamo.numero_seguimiento})` : "";
    let mensaje = "";
    if (tipoRespuesta === "recibido") {
      mensaje = `Hola ${reclamo.nombre}, te contactamos de la Comuna de Estancia Vieja. Recibimos tu reclamo${ticket} sobre ${reclamo.tipo_servicio} y ya lo estamos gestionando.`;
    } else if (tipoRespuesta === "resuelto") {
      mensaje = `Hola ${reclamo.nombre}, te informamos desde la Comuna de Estancia Vieja que tu reclamo${ticket} sobre ${reclamo.tipo_servicio} ya fue solucionado. ¡Gracias por avisarnos!`;
    }
    const numLimpio = reclamo.telefono.replace(/\D/g, ''); 
    return `https://wa.me/549${numLimpio}?text=${encodeURIComponent(mensaje)}`;
  };

  // Filtrar reclamos para cada columna
  const nuevos = reclamos.filter(r => r.estado === "Nuevos");
  const enProceso = reclamos.filter(r => r.estado === "En Proceso");
  const resueltos = reclamos.filter(r => r.estado === "Resueltos");

  // Componente interno para la tarjeta del reclamo
  const TarjetaReclamo = ({ reclamo }) => {
    const colorPrioridad = {
      Alta: "bg-red-100 text-red-800 border-red-200",
      Media: "bg-amber-100 text-amber-800 border-amber-200",
      Baja: "bg-green-100 text-green-800 border-green-200"
    }[reclamo.prioridad] || "bg-gray-100";

    return (
      <div 
        draggable 
        onDragStart={(e) => handleDragStart(e, reclamo.id)}
        className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-3 cursor-grab active:cursor-grabbing hover:border-blue-400 transition flex flex-col"
      >
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {reclamo.tipo_servicio}
          </span>
          <select 
            value={reclamo.prioridad} 
            onChange={(e) => cambiarPrioridad(reclamo.id, e.target.value)}
            className={`text-xs font-bold px-2 py-1 rounded outline-none border cursor-pointer ${colorPrioridad}`}
          >
            <option value="Alta">Prioridad Alta</option>
            <option value="Media">Prioridad Media</option>
            <option value="Baja">Prioridad Baja</option>
          </select>
        </div>

        {/* Número de seguimiento */}
        {reclamo.numero_seguimiento && (
          <span className="inline-block text-[11px] font-black tracking-wider bg-slate-900 text-white px-2 py-0.5 rounded mb-2 w-fit">
            #{reclamo.numero_seguimiento}
          </span>
        )}
        
        <h4 className="font-bold text-gray-900 leading-tight mb-1">{reclamo.nombre}</h4>
        <p className="text-xs text-blue-600 font-bold mb-3">📞 {reclamo.telefono}</p>
        <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded-lg border border-gray-100 flex-1 whitespace-pre-wrap">
          {reclamo.descripcion}
        </p>

        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between gap-2">
           <a href={generarWhatsApp(reclamo, 'recibido')} target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 text-center text-xs font-bold py-2 rounded transition">
             💬 Aviso Recibido
           </a>
           <a href={generarWhatsApp(reclamo, 'resuelto')} target="_blank" rel="noopener noreferrer" className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-center text-xs font-bold py-2 rounded transition">
             ✅ Avisar Cierre
           </a>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <header className="mb-6">
        <h2 className="text-2xl font-extrabold text-gray-800">Tablero de Reclamos Vecinales</h2>
        <p className="text-gray-500 mt-1">Arrastra y suelta las tarjetas para cambiar su estado.</p>
      </header>

      {/* Tablero Kanban (Estilo Trello) */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        
        {/* Columna: Nuevos */}
        <div 
          onDragOver={handleDragOver} 
          onDrop={(e) => handleDrop(e, "Nuevos")} 
          className="bg-gray-100/80 rounded-2xl p-4 w-1/3 min-w-[320px] flex flex-col border border-gray-200"
        >
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-bold text-gray-700 uppercase text-sm tracking-wider">📥 Nuevos Ingresos</h3>
            <span className="bg-gray-200 text-gray-600 font-bold px-2 py-0.5 rounded-full text-xs">{nuevos.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto pr-2">
            {nuevos.map(r => <TarjetaReclamo key={r.id} reclamo={r} />)}
            {nuevos.length === 0 && <div className="text-center p-6 text-sm font-medium text-gray-400 border-2 border-dashed border-gray-300 rounded-xl">Arrastra reclamos aquí</div>}
          </div>
        </div>

        {/* Columna: En Proceso */}
        <div 
          onDragOver={handleDragOver} 
          onDrop={(e) => handleDrop(e, "En Proceso")} 
          className="bg-amber-50/50 rounded-2xl p-4 w-1/3 min-w-[320px] flex flex-col border border-amber-200/50"
        >
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-bold text-amber-800 uppercase text-sm tracking-wider">🚧 En Proceso</h3>
            <span className="bg-amber-200 text-amber-800 font-bold px-2 py-0.5 rounded-full text-xs">{enProceso.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto pr-2">
            {enProceso.map(r => <TarjetaReclamo key={r.id} reclamo={r} />)}
            {enProceso.length === 0 && <div className="text-center p-6 text-sm font-medium text-amber-300 border-2 border-dashed border-amber-200 rounded-xl">Arrastra reclamos aquí</div>}
          </div>
        </div>

        {/* Columna: Resueltos */}
        <div 
          onDragOver={handleDragOver} 
          onDrop={(e) => handleDrop(e, "Resueltos")} 
          className="bg-green-50/50 rounded-2xl p-4 w-1/3 min-w-[320px] flex flex-col border border-green-200/50"
        >
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-bold text-green-800 uppercase text-sm tracking-wider">✅ Resueltos</h3>
            <span className="bg-green-200 text-green-800 font-bold px-2 py-0.5 rounded-full text-xs">{resueltos.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto pr-2">
            {resueltos.map(r => <TarjetaReclamo key={r.id} reclamo={r} />)}
            {resueltos.length === 0 && <div className="text-center p-6 text-sm font-medium text-green-300 border-2 border-dashed border-green-200 rounded-xl">Arrastra reclamos aquí</div>}
          </div>
        </div>

      </div>
    </div>
  );
}