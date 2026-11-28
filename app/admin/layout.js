"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Menú Lateral Persistente */}
      <aside className="w-64 bg-[#1a2b4b] text-white p-6 flex flex-col sticky top-0 h-screen">
        <div className="mb-10">
          <h2 className="text-xl font-extrabold">Estancia Vieja</h2>
          <p className="text-green-400 text-xs font-bold uppercase tracking-wider">Modo Administrador</p>
        </div>
        <nav className="flex-1 space-y-2">
          <Link href="/admin" className={`block px-4 py-3 rounded-xl transition ${pathname === "/admin" ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Resumen
          </Link>
          <Link href="/admin/eventos" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/eventos") ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Eventos
          </Link>
          <Link href="/admin/medicos" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/medicos") ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Salud y Médicos
          </Link>
          <Link href="/admin/alertas" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/alertas") ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Alertas Servicios
          </Link>
          <Link href="/admin/residuos" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/residuos") ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Recolección de Residuos
          </Link>
          <Link href="/admin/reclamos" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/reclamos") ? "bg-white/10 font-bold text-amber-300" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Reclamos Vecinales
          </Link>
          <Link href="/admin/deportes" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/deportes") ? "bg-white/10 font-bold" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Deportes
          </Link>
          <Link href="/admin/denuncias" className={`block px-4 py-3 rounded-xl transition ${pathname.includes("/admin/denuncias") ? "bg-white/10 font-bold text-red-300" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}>
            Denuncias
          </Link>
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto bg-red-500/20 text-red-400 font-bold py-3 rounded-xl hover:bg-red-500/30 transition"
        >
          Cerrar Sesión
        </button>
      </aside>

      {/* Contenido Dinámico */}
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}