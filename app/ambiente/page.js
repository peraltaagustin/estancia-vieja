"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";

export default function Ambiente() {
  const ejes = [
    {
      titulo: "Cuidado del Bosque Nativo",
      desc: "Protección de flora autóctona, reforestación en espacios públicos y prevención de incendios forestales.",
      icono: "🌳",
      color: "bg-emerald-50 border-emerald-200 text-emerald-900"
    },
    {
      titulo: "Puntos Verdes y Reciclaje",
      desc: "Separación en origen de plásticos, cartón, vidrio y aceite vegetal usado en puntos distribuidos por la comuna.",
      icono: "♻️",
      color: "bg-lime-50 border-lime-200 text-lime-900"
    },
    {
      titulo: "Cuidado del Arroyo y Cuencas",
      desc: "Monitoreo de calidad del agua, limpieza de márgenes y concientización turística responsable.",
      icono: "💧",
      color: "bg-cyan-50 border-cyan-200 text-cyan-900"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
      <Navbar />

      <section className="bg-emerald-700 text-white py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Ambiente y Sustentabilidad</h1>
          <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto">
            Cuidamos el entorno natural de Estancia Vieja con programas de reciclaje, preservación serrana y educación ambiental.
          </p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ejes.map((eje, idx) => (
            <motion.div
              key={eje.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className={`rounded-3xl p-8 border-2 shadow-sm ${eje.color}`}
            >
              <div className="text-4xl mb-4">{eje.icono}</div>
              <h3 className="text-xl font-extrabold mb-2">{eje.titulo}</h3>
              <p className="text-sm opacity-90 leading-relaxed">{eje.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">¿Querés solicitar poda o reportar un microbasural?</h2>
            <p className="text-gray-600">Ingresá tu solicitud con número de seguimiento desde la sección de Servicios Públicos.</p>
          </div>
          <a href="/servicios#formulario-reclamos" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition shrink-0">
            Ir a Reclamos →
          </a>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}