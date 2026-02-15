import LoginForm from "@/src/components/login";

export default function Home() {
  const handleLogin = async (credentials) => {
    // Aquí conectarás con tu AuthContext más adelante
    console.log("Credenciales recibidas:", credentials);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center p-12 bg-zinc-950 text-white">
        <div className="max-w-md space-y-3">
          <div className="inline-block rounded-full bg-zinc-800/50 px-3 py-1 text-[10px] uppercase tracking-wider font-semibold text-zinc-400 border border-zinc-700/50">
            Desarrollado por Horizon Foundation
          </div>

          <h1 className="text-8xl font-bold tracking-tighter">
            Sy<span className="text-blue-500">cor</span>
            <span className="block text-sm tracking-widest font-light uppercase text-zinc-500 mt-2">
              Web app system
            </span>
          </h1>

          <p className="text-lg text-zinc-400 leading-relaxed">
            Gestión inteligente de asistencias, alumnos y grados en un solo
            lugar.
          </p>
        </div>
      </div>

      {/* --- MITAD DERECHA: FORMULARIO (Tema Claro) --- */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-[380px]">
          <LoginForm onLogin={handleLogin} />

          {/* Pie de página */}
          <p className="mt-10 text-center text-xs text-zinc-400 uppercase tracking-widest">
            ¿Problemas con tu cuenta? <br />
            <span className="cursor-pointer font-bold text-zinc-900 hover:text-blue-600 transition-colors">
              Contactar soporte técnico
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
