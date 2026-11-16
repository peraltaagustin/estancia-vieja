"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Seguridad() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Cabecera Roja */}
      <section className="bg-red-700 text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-red-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg border border-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Seguridad Ciudadana</h1>
          <p className="text-lg md:text-xl text-red-100 max-w-2xl mx-auto">
            Directorio de emergencias y contactos útiles. Ante cualquier eventualidad, no dudes en comunicarte con las fuerzas de seguridad o la guardia comunal.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        
        {/* Grilla de Emergencias (Botones de Llamada Directa) */}
        <h2 className="text-2xl font-extrabold text-gray-800 mb-8">Teléfonos de Emergencia</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Policía */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:border-red-300 transition">
            <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Policía de Córdoba</h3>
            <p className="text-gray-500 text-sm mb-4">Emergencias policiales</p>
            <a href="tel:101" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-2xl tracking-widest">
              101
            </a>
          </div>

          {/* Bomberos */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:border-red-300 transition">
            <div className="w-16 h-16 bg-red-100 text-red-700 rounded-full flex items-center justify-center mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Bomberos</h3>
            <p className="text-gray-500 text-sm mb-4">Incendios y rescates</p>
            <a href="tel:100" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition text-2xl tracking-widest">
              100
            </a>
          </div>

          {/* Ambulancia */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:border-red-300 transition">
            <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Ambulancia (CEP)</h3>
            <p className="text-gray-500 text-sm mb-4">Urgencias médicas</p>
            <a href="tel:107" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition text-2xl tracking-widest">
              107
            </a>
          </div>
        </div>

        {/* Guardia Comunal y WhatsApp */}
        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:border-r border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Guardia Comunal</h3>
              <p className="text-gray-600 mb-6">Personal municipal disponible para asistencia primaria, reclamos urgentes en vía pública o desvíos de tránsito.</p>
              <a href="tel:03541208577" className="inline-flex items-center justify-center w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition text-lg gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                (3541) 208577
              </a>
            </div>
            
            <div className="bg-green-50 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-green-900 mb-2">Red de Vecinos Alerta</h3>
              <p className="text-green-800 mb-6">Sumate al grupo de WhatsApp oficial de seguridad comunal para estar en contacto directo con las autoridades y los vecinos.</p>
              <a href="#" className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition text-lg gap-2 shadow-sm">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                Unirme al Grupo
              </a>
            </div>
          </div>
        </div>

      </section>

      <Footer />
    </main>
  );
}