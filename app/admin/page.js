"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ eventos: 0, medicos: 0, alertas: 0 });
  const router = useRouter();

  useEffect(() => {
    const checkSessionAndFetchStats = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin/login");
        return;
      }

      // Ejecutar las tres consultas de conteo al mismo tiempo para mayor velocidad
      const [eventosRes, medicosRes, alertasRes] = await Promise.all([
        supabase.from("eventos").select("id", { count: "exact", head: true }),
        supabase.from("medicos_salud").select("id", { count: "exact", head: true }),
        supabase.from("servicios_publicos").select("id", { count: "exact", head: true })
      ]);

      setStats({
        eventos: eventosRes.count || 0,
        medicos: medicosRes.count || 0,
        alertas: alertasRes.count || 0
      });

      setLoading(false);
    };
    checkSessionAndFetchStats();
  }, [router]);

  if (loading) {
    return <div className="flex items-center justify-center h-full font-bold text-gray-500">Calculando estadísticas...</div>;
  }

  return (
    <>
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-800">Bienvenido al Gestor Comunal</h1>
        <p className="text-gray-500 mt-2">Selecciona un módulo en el menú lateral para administrar la información.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
            <h3 className="text-gray-500 font-bold text-sm uppercase">Eventos Totales</h3>
            <p className="text-5xl font-extrabold text-green-700 mt-2">{stats.eventos}</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
            <h3 className="text-gray-500 font-bold text-sm uppercase">Médicos Registrados</h3>
            <p className="text-5xl font-extrabold text-blue-700 mt-2">{stats.medicos}</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
            <h3 className="text-gray-500 font-bold text-sm uppercase">Alertas / Servicios</h3>
            <p className="text-5xl font-extrabold text-yellow-600 mt-2">{stats.alertas}</p>
         </div>
      </div>
    </>
  );
}