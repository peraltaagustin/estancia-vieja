"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Navbar() {
  const [alertaActiva, setAlertaActiva] = useState(null);

  useEffect(() => {
    const fetchAlerta = async () => {
      const { data } = await supabase
        .from('servicios_publicos')
        .select('*')
        .eq('estado', 'Activo')
        .order('fecha_actualizacion', { ascending: false })
        .limit(1);
        
      if (data && data.length > 0) {
        setAlertaActiva(data[0]);
      }
    };
    fetchAlerta();
  }, []);

  return (
    <>
      {alertaActiva && (
        <div className="bg-yellow-400 text-yellow-950 text-sm md:text-base font-bold py-3.5 text-center flex items-center justify-center gap-2.5 px-4 shadow-sm relative z-50">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
          <span className="uppercase text-xs md:text-sm tracking-wider font-extrabold">{alertaActiva.tipo_servicio}:</span> 
          <span>{alertaActiva.titulo_aviso}</span>
        </div>
      )}

      <nav className="bg-green-700 text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-2.5">
              <div className="bg-white text-green-700 p-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold">Estancia Vieja</span>
                <span className="text-[11px] uppercase tracking-wider text-green-100">Comuna Oficial</span>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-6 font-semibold text-sm">
              <Link href="/" className="hover:text-green-200 transition">Inicio</Link>
              <Link href="/salud" className="hover:text-green-200 transition">Salud</Link>
              <Link href="/residuos" className="hover:text-green-200 transition">Residuos</Link>
              <Link href="/seguridad" className="hover:text-green-200 transition">Seguridad</Link>
              <Link href="/servicios" className="hover:text-green-200 transition">Servicios</Link>
              <Link href="/deportes" className="hover:text-green-200 transition">Deportes</Link>
              <Link href="/transporte" className="hover:text-green-200 transition">Transporte</Link>
              <Link href="/ambiente" className="hover:text-green-200 transition">Ambiente</Link>
            </div>

            <div>
              <Link href="/admin" className="bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm hover:bg-gray-800 transition flex items-center gap-2 font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                Panel Admin
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}