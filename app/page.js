"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { motion } from "framer-motion"; 

export default function Home() {
  const [eventos, setEventos] = useState([]);
  const [loadingEventos, setLoadingEventos] = useState(true);
  const [eventoModal, setEventoModal] = useState(null);

  useEffect(() => {
    const fetchProximosEventos = async () => {
      const hoy = new Date().toISOString().split('T')[0];
      const { data } = await supabase
        .from("eventos")
        .select("*")
        .gte("fecha_inicio", hoy)
        .order("fecha_inicio", { ascending: true })
        .limit(2); 
        
      if (data) setEventos(data);
      setLoadingEventos(false);
    };
    fetchProximosEventos();
  }, []);

  // Carga el script oficial de Instagram


  const formatearFecha = (fechaString) => {
    if (!fechaString) return { dia: '--', mes: '---' };
    const meses = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
    const partes = fechaString.split('-');
    if(partes.length !== 3) return { dia: '--', mes: '---' };
    return { dia: partes[2], mes: meses[parseInt(partes[1], 10) - 1] };
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
      <Navbar />

      <section className="relative w-full h-[450px] flex flex-col items-center justify-center overflow-hidden bg-slate-600">
        <Image src="/banner.jpg" alt="Fondo Estancia Vieja" fill className="object-cover z-0 opacity-40 mix-blend-overlay" priority />
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 text-center text-white px-4 flex flex-col items-center justify-center -mt-16"
        >
          <span className="bg-white/20 border border-white/30 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-medium mb-6">
            Tierra del Indio Bamba
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-xl">
            Bienvenido a<br/>Estancia Vieja
          </h1>
          <p className="text-lg md:text-2xl font-medium max-w-2xl mx-auto drop-shadow-md">
            Naturaleza, tranquilidad y gestión comunal a tu servicio.
          </p>
        </motion.div>
      </section>

      {/* Botonera de 7 Columnas */}
      <section className="max-w-7xl mx-auto px-4 w-full relative z-30 -mt-20 mb-8">
        <div className="bg-white rounded-3xl shadow-xl p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 border border-gray-100">
          {[
            { href: "/salud", color: "bg-blue-600", icon: <><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/></>, label: "Salud" },
            { href: "/residuos", color: "bg-green-500", icon: <><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></>, label: "Residuos" },
            { href: "/seguridad", color: "bg-red-600", icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></>, label: "Seguridad" },
            { href: "/servicios", color: "bg-amber-500", icon: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>, label: "Servicios" },
            { href: "/deportes", color: "bg-purple-600", icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>, label: "Deportes" },
            { href: "/transporte", color: "bg-teal-600", icon: <><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>, label: "Transporte" },
            { href: "/ambiente", color: "bg-emerald-600", icon: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></>, label: "Ambiente" }
          ].map((btn, index) => (
            <motion.a 
              key={btn.label}
              href={btn.href} 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`${btn.color} text-white p-5 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col items-center justify-center min-h-[130px] text-center group`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="mb-3 w-9 h-9 group-hover:scale-110 transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {btn.icon}
              </svg>
              <span className="font-bold text-sm">{btn.label}</span>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row gap-8 mb-16">
        <div className="lg:w-8/12 flex flex-col gap-8">
          {/* Nuestra Comuna */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold text-[#1a2b4b] mb-2">Nuestra Comuna</h2>
              <div className="w-12 h-1 bg-green-600 mb-6"></div>
              <p className="text-gray-600 leading-relaxed text-[15px] mb-6">
                Estancia Vieja es un lugar único donde la belleza de las sierras se encuentra con la paz y la tranquilidad que tu familia busca. Trabajamos día a día para mejorar nuestros servicios, cuidar el medio ambiente y fomentar el deporte y la salud en toda nuestra comunidad.
              </p>
              <a href="/historia" className="text-green-700 font-bold hover:underline flex items-center gap-1">
                Conocer más sobre nuestra historia <span className="text-lg">→</span>
              </a>
            </div>
            <div className="flex-1 bg-white rounded-2xl h-[200px] w-full flex items-center justify-center p-4 overflow-hidden">
              <img src="/nuestraComuna.jpg" alt="Logo Estancia Vieja" className="max-h-[180px] w-auto object-contain" />
            </div>
          </motion.div>

         {/* Turismo y Paisajes */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <div>
                <h2 className="text-3xl font-extrabold text-[#1a2b4b]">Turismo y Paisajes</h2>
                <div className="w-12 h-1 bg-green-600 mt-2"></div>
              </div>
              <a href="/galeria" className="bg-green-50 hover:bg-green-100 text-green-800 border border-green-200 font-bold px-4 py-2 rounded-xl text-sm transition w-fit">
                Ir a galería →
              </a>
            </div>
            <p className="text-gray-600 leading-relaxed text-[15px] mt-4 mb-8">
              Descubrí los rincones mágicos de Estancia Vieja. Desde el imponente Monumento al Indio Bamba hasta nuestros senderos naturales rodeados de flora y fauna autóctona.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Foto 1: Monumento */}
              <div className="bg-gray-200 rounded-2xl h-[340px] relative overflow-hidden group">
                <img
                  src="/estancia1.jpg"
                  alt="Monumento al Indio Bamba"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-white/90 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 z-10 shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg> Monumento
                </div>
              </div>

              {/* Columna derecha: Foto 2 + Video YouTube */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-200 rounded-2xl h-[162px] relative overflow-hidden group">
                  <img
                    src="/estancia2.jpg"
                    alt="Paisajes de Estancia Vieja"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="bg-black rounded-2xl h-[162px] relative overflow-hidden">
                  <iframe
                    src="https://www.youtube.com/embed/fMN04s5ltdM"
                    title="Video de Estancia Vieja"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Próximos Eventos */}
          <div className="mt-4">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-3xl font-extrabold text-[#1a2b4b]">Próximos Eventos</h2>
                <p className="text-gray-500 mt-1">Cronograma de actividades</p>
              </div>
              <a href="/agenda" className="bg-gray-100 text-gray-700 font-medium px-4 py-2 rounded-xl text-sm hover:bg-gray-200 transition">Ver agenda completa</a>
            </motion.div>
            
            {loadingEventos ? (
              <div className="text-center py-8 font-bold text-gray-400">Cargando próximos eventos...</div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {eventos.map((ev, idx) => {
                  const fecha = formatearFecha(ev.fecha_inicio);
                  const imagenPortada = ev.imagen_url ? ev.imagen_url.split(',')[0] : null;

                  return (
                    <motion.div key={ev.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: idx * 0.2 }} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-lg transition-shadow">
                      <div className="h-48 bg-gray-200 relative overflow-hidden group">
                        {imagenPortada && <img src={imagenPortada} alt={ev.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
                        {imagenPortada && <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:opacity-10"></div>}
                        <div className="absolute top-4 left-4 bg-white rounded-lg p-2 text-center shadow-md min-w-[55px] leading-tight border border-gray-100 z-10">
                          <div className="text-xl font-bold text-gray-900">{fecha.dia}</div>
                          <div className="text-[10px] uppercase font-extrabold text-green-700">{fecha.mes}</div>
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="text-xs text-gray-500 mb-2 flex items-center gap-1 font-bold">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> {ev.hora || "Horario a confirmar"}
                        </div>
                        <h3 className="text-xl font-extrabold text-gray-900 mb-2">{ev.titulo}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{ev.descripcion}</p>
                        <div className="mt-auto pt-4 border-t border-gray-100">
                          <button onClick={() => setEventoModal(ev)} className="w-full text-center text-green-600 font-bold text-sm hover:text-green-800 transition">Ver más detalles →</button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                {eventos.length === 0 && <div className="col-span-2 text-center py-12 bg-white rounded-3xl border border-gray-100 text-gray-500">No hay eventos programados próximamente.</div>}
              </div>
            )}
          </div>
        </div>

        {/* Feed de Instagram */}
      {/* Feed de Instagram */}
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:w-4/12">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border flex items-center justify-center rounded-full">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-sm text-gray-900">comunaestanciaviejaoficial</div>
                  <div className="text-[11px] text-gray-500">Instagram Oficial</div>
                </div>
              </div>
              <a href="https://www.instagram.com/comunaestanciaviejaoficial/?hl=es" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 transition text-white text-xs font-bold px-4 py-1.5 rounded-lg">Seguir</a>
            </div>
            
            <div className="p-3 flex flex-col items-center">
              <div className="w-full rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
               <iframe
  src="https://www.instagram.com/p/DgQlvDGIDBJ/embed/"
  className="w-full h-[540px]"
  frameBorder="0"
  scrolling="no"
  allowTransparency={true}
  title="Publicación de Instagram"
/>
              </div>

              <a href="https://www.instagram.com/comunaestanciaviejaoficial/?hl=es" target="_blank" rel="noopener noreferrer" className="block text-center text-blue-500 font-bold text-sm hover:underline mt-4 mb-2">
                Ver más publicaciones en Instagram
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />

      {eventoModal && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }} className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button onClick={() => setEventoModal(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/10 hover:bg-black/20 text-gray-800 rounded-full flex items-center justify-center z-50 transition"><svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
            <div className="p-8 md:p-10">
              <div className="inline-block bg-green-100 text-green-800 font-bold px-3 py-1 rounded-lg text-sm mb-4">📅 {eventoModal.fecha_inicio} {eventoModal.hora && `• ${eventoModal.hora} hs`}</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{eventoModal.titulo}</h2>
              <p className="text-gray-600 font-medium mb-8 flex items-center gap-2"><svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> {eventoModal.ubicacion || "Ubicación no especificada"}</p>
              <div className="prose prose-green max-w-none text-gray-700 whitespace-pre-wrap mb-8 text-lg leading-relaxed">{eventoModal.descripcion}</div>
              {eventoModal.imagen_url && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  {eventoModal.imagen_url.split(',').map((url, idx) => (<img key={idx} src={url} alt={`Imagen ${idx+1}`} className="w-full h-auto rounded-2xl shadow-sm border border-gray-100 object-cover" />))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}