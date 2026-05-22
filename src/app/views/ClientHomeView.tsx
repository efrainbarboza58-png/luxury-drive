import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Car as CarIcon, Clock, CalendarDays, CheckCircle2, XCircle } from "lucide-react";
import { useAppContext, Car } from "../context/AppContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useNavigate } from "react-router";

export function ClientHomeView() {
  const { cars, user, addRequest } = useAppContext();
  const navigate = useNavigate();
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  
  // Rental Form State
  const [durationValue, setDurationValue] = useState<number>(1);
  const [durationType, setDurationType] = useState<"hour" | "day">("hour");
  const [clientName, setClientName] = useState(user?.name || "");

  const handleRentClick = (car: Car) => {
    if (!user) {
      navigate("/login");
      return;
    }
    setSelectedCar(car);
    setDurationValue(1);
    setDurationType("hour");
    setClientName(user.name);
  };

  const handleCloseModal = () => {
    setSelectedCar(null);
  };

  const calculateTotal = () => {
    if (!selectedCar) return 0;
    return durationType === "hour" 
      ? selectedCar.priceHour * durationValue 
      : selectedCar.priceDay * durationValue;
  };

  const submitRentalRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar) return;

    addRequest({
      carId: selectedCar.id,
      clientName,
      durationValue,
      durationType,
      totalPrice: calculateTotal(),
    });
    
    alert("¡Solicitud enviada con éxito! El administrador la revisará pronto.");
    handleCloseModal();
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tighter"
        >
          Experiencia <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Premium</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral-400 max-w-2xl mx-auto"
        >
          Conduce los vehículos más exclusivos del mundo. Renta por hora o por día con nuestro servicio de guante blanco.
        </motion.p>
      </section>

      {/* Cars Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map((car, index) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden backdrop-blur-sm hover:border-white/20 transition-all duration-500"
          >
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <img 
                src={car.image} 
                alt={car.model} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 z-20">
                {car.status === "Disponible" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 backdrop-blur-md">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Disponible
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/20 backdrop-blur-md">
                    <XCircle className="w-3.5 h-3.5" />
                    Rentado
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 relative z-20 space-y-4">
              <h3 className="text-2xl font-bold">{car.model}</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-neutral-300">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="font-mono">${car.priceHour}<span className="text-xs text-neutral-500">/hr</span></span>
                </div>
                <div className="flex items-center gap-2 text-neutral-300">
                  <CalendarDays className="w-4 h-4 text-purple-400" />
                  <span className="font-mono">${car.priceDay}<span className="text-xs text-neutral-500">/día</span></span>
                </div>
              </div>

              <Button 
                className="w-full mt-4" 
                variant={car.status === "Disponible" ? "default" : "outline"}
                disabled={car.status !== "Disponible"}
                onClick={() => handleRentClick(car)}
              >
                {car.status === "Disponible" ? "Solicitar Renta" : "No Disponible"}
              </Button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Rental Modal */}
      <AnimatePresence>
        {selectedCar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={handleCloseModal}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 bg-white/5">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <CarIcon className="w-6 h-6" />
                  Solicitar {selectedCar.model}
                </h2>
              </div>
              
              <form onSubmit={submitRentalRequest} className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">Nombre Completo</label>
                    <Input 
                      required 
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-neutral-300">Tipo de renta</label>
                      <select 
                        className="flex h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                        value={durationType}
                        onChange={(e) => setDurationType(e.target.value as "hour" | "day")}
                      >
                        <option value="hour" className="bg-neutral-900">Por Hora</option>
                        <option value="day" className="bg-neutral-900">Por Día</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-neutral-300">Cantidad</label>
                      <Input 
                        type="number" 
                        min="1" 
                        required 
                        value={durationValue}
                        onChange={(e) => setDurationValue(parseInt(e.target.value) || 1)}
                      />
                    </div>
                  </div>

                  {/* Faux File Inputs for prototype */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">Identificación (INE/Pasaporte)</label>
                    <Input type="file" accept="image/*" className="text-neutral-400" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-300">Licencia de Conducir</label>
                    <Input type="file" accept="image/*" className="text-neutral-400" required />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-neutral-400">Total Estimado</p>
                      <p className="text-xs text-neutral-500 mt-1">
                        {durationValue} {durationType === "hour" ? "horas" : "días"} x ${durationType === "hour" ? selectedCar.priceHour : selectedCar.priceDay}
                      </p>
                    </div>
                    <span className="text-3xl font-mono font-bold text-white">${calculateTotal()}</span>
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
                  <Button type="button" variant="ghost" onClick={handleCloseModal}>
                    Cancelar
                  </Button>
                  <Button type="submit" variant="success">
                    Confirmar Solicitud
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
