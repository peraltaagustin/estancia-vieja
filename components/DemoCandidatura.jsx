"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function DemoCandidatura() {
  const pathname = usePathname();
  const esInicio = pathname === "/";
  const [mostrarSplash, setMostrarSplash] = useState(esInicio);
  const [mostrarFlotante, setMostrarFlotante] = useState(!esInicio);

  useEffect(() => {
    if (pathname === "/") {
      setMostrarSplash(true);
      setMostrarFlotante(false);
      const timer = setTimeout(() => {
        setMostrarSplash(false);
        setMostrarFlotante(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setMostrarSplash(false);
      setMostrarFlotante(true);
    }
  }, [pathname]);

  // No tapar el panel administrador
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Pantalla completa inicial (solo en Inicio, 2 segundos) */}
      <AnimatePresence>
        {mostrarSplash && esInicio && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-[100] bg-slate-850 flex items-center justify-center p-4"
          >
            <img
              src="/tarjeta.png"
              alt="Presentación Candidatura"
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ventana flotante abajo a la derecha (más grande) */}
      <AnimatePresence>
        {mostrarFlotante && (
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-5 right-5 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-2.5 w-56 sm:w-64 group"
          >
            <button
              onClick={() => setMostrarFlotante(false)}
              title="Cerrar"
              className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-gray-900 text-white rounded-full text-xs font-bold flex items-center justify-center shadow-md hover:bg-red-600 transition"
            >
              ✕
            </button>
            <img
              src="/tarjeta.png"
              alt="Candidatura"
              className="w-full h-auto rounded-xl object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}