import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white pt-16 pb-8 border-t-4 border-green-600 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grilla 4 Columnas[cite: 37] */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Columna 1: Logo y Redes */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <span className="text-xl font-bold">Estancia Vieja</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Gestión comunal trabajando para una mejor calidad de vida, cuidando nuestro entorno y nuestra gente.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Columna 2: Enlaces Útiles */}
          <div>
            <h3 className="text-lg font-bold mb-6">Enlaces Útiles</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-300">
              <li><Link href="/" className="hover:text-white">Inicio</Link></li>
              <li><Link href="/salud" className="hover:text-white">Salud y Dispensario</Link></li>
              <li><Link href="/residuos" className="hover:text-white">Cronograma de Residuos</Link></li>
              <li><Link href="/seguridad" className="hover:text-white">Seguridad Ciudadana</Link></li>
              <li><Link href="/deportes" className="hover:text-white">Deportes</Link></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contacto</h3>
            <ul className="space-y-6 text-sm text-gray-300">
              <li className="flex gap-3">
                <svg className="text-green-500 shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Ruta 38, Km 14.5<br/>Estancia Vieja, Córdoba</span>
              </li>
              <li className="flex gap-3 items-center">
                <svg className="text-green-500 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>(3541) 743900 - Administración</span>
              </li>
              <li className="flex gap-3 items-center">
                <svg className="text-green-500 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>(3541) 208577 - Guardia Local</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: WhatsApp */}
          <div>
            <h3 className="text-lg font-bold mb-6">Estancia Vieja Informa</h3>
            <p className="text-gray-300 text-sm mb-6">
              Sumate a nuestro grupo oficial para recibir noticias, alertas y avisos importantes.
            </p>
            <a href="#" className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition w-full">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              Unirme al WhatsApp
            </a>
          </div>

        </div>

        {/* Derechos y Firma[cite: 37] */}
        <div className="border-t border-gray-800 pt-8 flex flex-col items-center justify-center text-center text-xs text-gray-500 space-y-2">
          <p>© 2026 Comuna de Estancia Vieja - Todos los derechos reservados.</p>
          <p className="font-bold tracking-widest text-gray-600">DESARROLLADO POR PULDRAK SISTEMAS</p>
        </div>
        
      </div>
    </footer>
  );
}