import { Outlet, Link, useNavigate } from "react-router";
import { CarFront, LogOut, User as UserIcon, LayoutDashboard } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { Button } from "./ui/Button";

export function Layout() {
  const { user, login, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-white/30 font-sans flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <CarFront className="w-8 h-8 text-white transition-transform group-hover:scale-110" />
            <span className="font-bold text-xl tracking-widest">LUXURY<span className="text-white/50">DRIVE</span></span>
          </Link>

          <nav className="flex items-center gap-4">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link to="/admin">
                    <Button variant="ghost" className="gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                )}
                <div className="flex items-center gap-3 border-l border-white/10 pl-4 ml-2">
                  <div className="flex items-center gap-2 text-sm text-neutral-300">
                    <UserIcon className="w-4 h-4" />
                    <span>{user.name}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="text-neutral-400 hover:text-white">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
                <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                  onClick={() => {
                    login("dueño-admin@luxurydrive.com", "admin");
                    navigate("/admin");
                  }}
                >
                  Probar Panel Dueño
                </Button>
                <Link to="/login">
                  <Button variant="ghost">Iniciar Sesión</Button>
                </Link>
                <Link to="/register">
                  <Button>Registrarse</Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-auto bg-black/20 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-4 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} LUXURY DRIVE. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
