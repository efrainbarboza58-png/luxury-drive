import { createContext, useContext, useState, ReactNode } from "react";

export type CarStatus = "Disponible" | "Rentado";

export interface Car {
  id: string;
  model: string;
  image: string;
  priceHour: number;
  priceDay: number;
  status: CarStatus;
}

export type RequestStatus = "Pendiente" | "Aceptada" | "Rechazada";

export interface RentalRequest {
  id: string;
  carId: string;
  clientName: string;
  durationValue: number;
  durationType: "hour" | "day";
  totalPrice: number;
  status: RequestStatus;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "client";
}

interface AppContextType {
  cars: Car[];
  requests: RentalRequest[];
  user: User | null;
  login: (email: string, role: "admin" | "client") => void;
  logout: () => void;
  addCar: (car: Omit<Car, "id">) => void;
  updateCar: (id: string, car: Partial<Car>) => void;
  deleteCar: (id: string) => void;
  addRequest: (req: Omit<RentalRequest, "id" | "status" | "createdAt">) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  deleteRequest: (id: string) => void;
}

const mockCars: Car[] = [
  {
    id: "1",
    model: "Tesla Model S Plaid",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    priceHour: 150,
    priceDay: 1200,
    status: "Disponible",
  },
  {
    id: "2",
    model: "Lamborghini Huracán",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800",
    priceHour: 300,
    priceDay: 2500,
    status: "Disponible",
  },
  {
    id: "3",
    model: "Porsche 911 GT3",
    image: "https://images.unsplash.com/photo-1503376712351-1f7df2b8f886?auto=format&fit=crop&q=80&w=800",
    priceHour: 200,
    priceDay: 1800,
    status: "Rentado",
  },
  {
    id: "4",
    model: "Mercedes-AMG G63",
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
    priceHour: 180,
    priceDay: 1500,
    status: "Disponible",
  },
];

const mockRequests: RentalRequest[] = [
  {
    id: "1",
    carId: "3",
    clientName: "Carlos Slim",
    durationValue: 2,
    durationType: "day",
    totalPrice: 3600,
    status: "Aceptada",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    carId: "1",
    clientName: "Ana de Armas",
    durationValue: 5,
    durationType: "hour",
    totalPrice: 750,
    status: "Pendiente",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    carId: "2",
    clientName: "Luis Miguel",
    durationValue: 1,
    durationType: "day",
    totalPrice: 2500,
    status: "Pendiente",
    createdAt: new Date().toISOString(),
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<Car[]>(mockCars);
  const [requests, setRequests] = useState<RentalRequest[]>(mockRequests);
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, role: "admin" | "client") => {
    setUser({ id: Math.random().toString(), name: email.split("@")[0], email, role });
  };

  const logout = () => setUser(null);

  const addCar = (car: Omit<Car, "id">) => {
    setCars([...cars, { ...car, id: Math.random().toString() }]);
  };

  const updateCar = (id: string, updates: Partial<Car>) => {
    setCars(cars.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCar = (id: string) => {
    setCars(cars.filter((c) => c.id !== id));
  };

  const addRequest = (req: Omit<RentalRequest, "id" | "status" | "createdAt">) => {
    setRequests([
      ...requests,
      { ...req, id: Math.random().toString(), status: "Pendiente", createdAt: new Date().toISOString() },
    ]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus) => {
    const reqToUpdate = requests.find((r) => r.id === id);
    if (reqToUpdate && status === "Aceptada") {
      updateCar(reqToUpdate.carId, { status: "Rentado" });
    }
    
    setRequests(
      requests.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const deleteRequest = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        cars,
        requests,
        user,
        login,
        logout,
        addCar,
        updateCar,
        deleteCar,
        addRequest,
        updateRequestStatus,
        deleteRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
