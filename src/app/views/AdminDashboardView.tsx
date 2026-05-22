import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Trash2, Check, X, Car as CarIcon, Users, DollarSign, TrendingUp, Activity } from "lucide-react";
import { useAppContext, Car, RentalRequest } from "../context/AppContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function AdminDashboardView() {
  const { cars, requests, addCar, deleteCar, updateCar, updateRequestStatus, deleteRequest } = useAppContext();
  const [activeTab, setActiveTab] = useState<"cars" | "requests">("requests");

  // Add Car State
  const [showAddCar, setShowAddCar] = useState(false);
  const [newCar, setNewCar] = useState({ model: "", image: "", priceHour: "", priceDay: "", status: "Disponible" as const });

  const handleAddCar = (e: React.FormEvent) => {
    e.preventDefault();
    addCar({
      model: newCar.model,
      image: newCar.image || "https://images.unsplash.com/photo-1563720225384-9c0f12990075?auto=format&fit=crop&q=80&w=800", // fallback
      priceHour: Number(newCar.priceHour),
      priceDay: Number(newCar.priceDay),
      status: newCar.status,
    });
    setShowAddCar(false);
    setNewCar({ model: "", image: "", priceHour: "", priceDay: "", status: "Disponible" });
  };

  const pendingRequests = requests.filter(r => r.status === "Pendiente");
  
  // Calculate some mock stats for the owner
  const totalRevenue = requests.filter(r => r.status === "Aceptada").reduce((acc, curr) => acc + curr.totalPrice, 0);
  const activeRentals = cars.filter(c => c.status === "Rentado").length;
  const totalCars = cars.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Panel del Dueño</h1>
          <p className="text-neutral-400">Visión general del negocio, flota y solicitudes.</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg backdrop-blur-md border border-white/10">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "requests" ? "bg-white/10 text-white shadow-sm" : "text-neutral-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Solicitudes
              {pendingRequests.length > 0 && (
                <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingRequests.length}</span>
              )}
            </div>
          </button>
          <button
            onClick={() => setActiveTab("cars")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "cars" ? "bg-white/10 text-white shadow-sm" : "text-neutral-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <CarIcon className="w-4 h-4" />
              Vehículos
            </div>
          </button>
        </div>
      </div>

      {/* Owner Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-neutral-400">Ingresos Totales</h3>
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg"><DollarSign className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold font-mono">${totalRevenue.toLocaleString()}</div>
          <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> +12.5% este mes</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-neutral-400">Autos en Renta</h3>
            <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Activity className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold font-mono">{activeRentals} <span className="text-lg text-neutral-500 font-sans">/ {totalCars}</span></div>
          <p className="text-xs text-blue-400 mt-2">Vehículos generando ganancias</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-neutral-400">Solicitudes Pendientes</h3>
            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><Users className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold font-mono">{pendingRequests.length}</div>
          <p className="text-xs text-purple-400 mt-2">Requieren tu atención</p>
        </motion.div>
      </div>

      {activeTab === "requests" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <h2 className="text-xl font-semibold">Solicitudes Recientes</h2>
          <div className="grid gap-4">
            {requests.length === 0 ? (
              <p className="text-neutral-500 text-center py-12">No hay solicitudes aún.</p>
            ) : (
              requests.map(req => {
                const car = cars.find(c => c.id === req.carId);
                return (
                  <div key={req.id} className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 backdrop-blur-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-lg">{req.clientName}</span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          req.status === 'Pendiente' ? 'bg-yellow-500/20 text-yellow-400' :
                          req.status === 'Aceptada' ? 'bg-emerald-500/20 text-emerald-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-400">
                        Vehículo: <span className="text-white">{car?.model || "Vehículo Eliminado"}</span>
                      </p>
                      <p className="text-sm text-neutral-400">
                        Duración: <span className="text-white">{req.durationValue} {req.durationType === 'hour' ? 'horas' : 'días'}</span>
                      </p>
                      <p className="text-sm font-mono text-blue-400">Total: ${req.totalPrice}</p>
                    </div>

                    {req.status === "Pendiente" ? (
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                          onClick={() => updateRequestStatus(req.id, "Rechazada")}
                        >
                          <X className="w-4 h-4 mr-2" /> Rechazar
                        </Button>
                        <Button 
                          variant="success"
                          onClick={() => updateRequestStatus(req.id, "Aceptada")}
                        >
                          <Check className="w-4 h-4 mr-2" /> Aceptar
                        </Button>
                      </div>
                    ) : (
                      <div className="flex justify-end">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="text-neutral-400 hover:text-red-400 hover:bg-red-500/10"
                          onClick={() => deleteRequest(req.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Eliminar historial
                        </Button>
                      </div>
                    )}
                  </div>
                );
              }).reverse() // Show newest first
            )}
          </div>
        </motion.div>
      )}

      {activeTab === "cars" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Flota de Vehículos</h2>
            <Button onClick={() => setShowAddCar(!showAddCar)} variant={showAddCar ? "outline" : "default"}>
              {showAddCar ? "Cancelar" : <><Plus className="w-4 h-4 mr-2" /> Agregar Vehículo</>}
            </Button>
          </div>

          {showAddCar && (
            <motion.form 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: "auto" }}
              onSubmit={handleAddCar}
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-neutral-400">Modelo</label>
                  <Input required value={newCar.model} onChange={e => setNewCar({...newCar, model: e.target.value})} placeholder="Ej. Ferrari F8" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-400">URL de Imagen</label>
                  <Input value={newCar.image} onChange={e => setNewCar({...newCar, image: e.target.value})} placeholder="https://..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-400">Precio por Hora ($)</label>
                  <Input type="number" required value={newCar.priceHour} onChange={e => setNewCar({...newCar, priceHour: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-neutral-400">Precio por Día ($)</label>
                  <Input type="number" required value={newCar.priceDay} onChange={e => setNewCar({...newCar, priceDay: e.target.value})} />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button type="submit">Guardar Vehículo</Button>
              </div>
            </motion.form>
          )}

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-neutral-400 border-b border-white/10">
                <tr>
                  <th className="p-4 font-medium">Vehículo</th>
                  <th className="p-4 font-medium">Tarifas</th>
                  <th className="p-4 font-medium">Estado</th>
                  <th className="p-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {cars.map(car => (
                  <tr key={car.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={car.image} alt={car.model} className="w-12 h-12 rounded-lg object-cover" />
                        <span className="font-medium text-white">{car.model}</span>
                      </div>
                    </td>
                    <td className="p-4 text-neutral-300 font-mono">
                      <div>${car.priceHour}/hr</div>
                      <div className="text-xs text-neutral-500">${car.priceDay}/día</div>
                    </td>
                    <td className="p-4">
                      <select 
                        className={`text-xs px-2 py-1 rounded-md bg-transparent border ${
                          car.status === 'Disponible' ? 'text-emerald-400 border-emerald-500/30' : 'text-red-400 border-red-500/30'
                        } focus:outline-none`}
                        value={car.status}
                        onChange={(e) => updateCar(car.id, { status: e.target.value as any })}
                      >
                        <option value="Disponible" className="bg-neutral-900">Disponible</option>
                        <option value="Rentado" className="bg-neutral-900">Rentado</option>
                      </select>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => deleteCar(car.id)} className="text-red-400 hover:text-red-300 hover:bg-red-500/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
