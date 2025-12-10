"use client";

import { useState, useEffect } from "react";
import { Search, Plus, Car, Calendar, Fuel, Settings, Eye, Edit, Wrench, Trash2, X, Clock, FileText } from "lucide-react";

// Tipos
interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  engine: string;
  license_plate: string;
  km: number;
  fuel: string;
  vin?: string;
  photo_url?: string;
  notes?: string;
  last_updated: string;
  maintenances: Maintenance[];
}

interface Maintenance {
  id: string;
  date: string;
  type: string;
  description: string;
  km: number;
  cost: number;
}

// Dados mock para demonstração
const mockVehicles: Vehicle[] = [
  {
    id: "1",
    brand: "BMW",
    model: "320d",
    year: 2020,
    engine: "2.0 Diesel",
    license_plate: "AA-11-BB",
    km: 45000,
    fuel: "Diesel",
    vin: "WBA12345678901234",
    photo_url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    notes: "Veículo em excelente estado",
    last_updated: "2024-01-15",
    maintenances: [
      { id: "m1", date: "2024-01-10", type: "Revisão", description: "Revisão dos 45.000 km", km: 45000, cost: 350 },
      { id: "m2", date: "2023-10-05", type: "Óleo", description: "Troca de óleo e filtros", km: 40000, cost: 120 },
    ]
  },
  {
    id: "2",
    brand: "Mercedes-Benz",
    model: "C200",
    year: 2019,
    engine: "1.5 Gasolina",
    license_plate: "BB-22-CC",
    km: 62000,
    fuel: "Gasolina",
    photo_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
    last_updated: "2024-01-12",
    maintenances: [
      { id: "m3", date: "2024-01-05", type: "Pneus", description: "Troca de pneus dianteiros", km: 62000, cost: 280 },
    ]
  },
  {
    id: "3",
    brand: "Audi",
    model: "A4",
    year: 2021,
    engine: "2.0 TFSI",
    license_plate: "CC-33-DD",
    km: 28000,
    fuel: "Gasolina",
    photo_url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop",
    last_updated: "2024-01-18",
    maintenances: []
  },
  {
    id: "4",
    brand: "Tesla",
    model: "Model 3",
    year: 2022,
    engine: "Elétrico",
    license_plate: "DD-44-EE",
    km: 15000,
    fuel: "Elétrico",
    photo_url: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
    last_updated: "2024-01-20",
    maintenances: [
      { id: "m4", date: "2024-01-15", type: "Software", description: "Atualização de software", km: 15000, cost: 0 },
    ]
  },
];

export default function MeusVeiculos() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"updated" | "km">("updated");
  const [filterFuel, setFilterFuel] = useState<string>("all");
  const [filterBrand, setFilterBrand] = useState<string>("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Evitar hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Filtrar e ordenar veículos
  const filteredVehicles = vehicles
    .filter((v) => {
      const matchesSearch =
        v.license_plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFuel = filterFuel === "all" || v.fuel === filterFuel;
      const matchesBrand = filterBrand === "all" || v.brand === filterBrand;
      return matchesSearch && matchesFuel && matchesBrand;
    })
    .sort((a, b) => {
      if (sortBy === "updated") {
        return new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime();
      }
      return b.km - a.km;
    });

  // Obter marcas únicas
  const uniqueBrands = Array.from(new Set(vehicles.map((v) => v.brand)));
  const uniqueFuels = Array.from(new Set(vehicles.map((v) => v.fuel)));

  // Remover veículo
  const handleRemove = (id: string) => {
    if (confirm("Tem certeza que deseja remover este veículo?")) {
      setVehicles(vehicles.filter((v) => v.id !== id));
    }
  };

  // Formatar número com locale consistente
  const formatNumber = (num: number) => {
    if (!mounted) return num.toString();
    return num.toLocaleString('pt-PT');
  };

  // Formatar data com locale consistente
  const formatDate = (dateString: string) => {
    if (!mounted) return dateString;
    return new Date(dateString).toLocaleDateString("pt-PT");
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      {/* Header */}
      <header className={`${darkMode ? "bg-gray-800" : "bg-white"} border-b ${darkMode ? "border-gray-700" : "border-gray-200"} sticky top-0 z-40 backdrop-blur-sm bg-opacity-90`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg">
                <img 
                  src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/03f238f3-6c2f-4f60-9191-9188f36e0f57.png" 
                  alt="AutoMaster Logo" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Meus Veículos</h1>
                <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  {filteredVehicles.length} veículo{filteredVehicles.length !== 1 ? "s" : ""} encontrado{filteredVehicles.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"} transition-colors`}
            >
              {darkMode ? "🌙" : "☀️"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Barra de pesquisa e filtros */}
        <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-6 mb-6 shadow-lg`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Pesquisa */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar matrícula ou modelo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg ${
                  darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-300"
                } border focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all`}
              />
            </div>

            {/* Ordenar por */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "updated" | "km")}
              className={`px-4 py-2.5 rounded-lg ${
                darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-300"
              } border focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all`}
            >
              <option value="updated">Última atualização</option>
              <option value="km">Kilometragem</option>
            </select>

            {/* Filtrar por marca */}
            <select
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
              className={`px-4 py-2.5 rounded-lg ${
                darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-300"
              } border focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all`}
            >
              <option value="all">Todas as marcas</option>
              {uniqueBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            {/* Filtrar por combustível */}
            <select
              value={filterFuel}
              onChange={(e) => setFilterFuel(e.target.value)}
              className={`px-4 py-2.5 rounded-lg ${
                darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-300"
              } border focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all`}
            >
              <option value="all">Todos os combustíveis</option>
              {uniqueFuels.map((fuel) => (
                <option key={fuel} value={fuel}>
                  {fuel}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid de veículos */}
        {filteredVehicles.length === 0 ? (
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-12 text-center shadow-lg`}>
            <Car className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2">Nenhum veículo encontrado</h3>
            <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} mb-6`}>
              {searchTerm || filterFuel !== "all" || filterBrand !== "all"
                ? "Tente ajustar os filtros de pesquisa"
                : "Adicione seu primeiro veículo para começar"}
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Plus className="w-5 h-5 inline mr-2" />
              Adicionar Veículo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className={`${
                  darkMode ? "bg-gray-800" : "bg-white"
                } rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                {/* Foto do veículo */}
                <div className="relative h-48 bg-gray-700 overflow-hidden">
                  {vehicle.photo_url ? (
                    <img
                      src={vehicle.photo_url}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Car className="w-16 h-16 text-gray-500" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {vehicle.year}
                  </div>
                </div>

                {/* Informações do veículo */}
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-1">
                    {vehicle.brand} {vehicle.model}
                  </h3>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-4`}>
                    {vehicle.engine}
                  </p>

                  <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-sm">
                      <Car className="w-4 h-4 text-orange-500" />
                      <span className="font-mono font-semibold">{vehicle.license_plate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Settings className="w-4 h-4 text-orange-500" />
                      <span>{formatNumber(vehicle.km)} km</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Fuel className="w-4 h-4 text-orange-500" />
                      <span>{vehicle.fuel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <span>Atualizado: {formatDate(vehicle.last_updated)}</span>
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedVehicle(vehicle)}
                      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg ${
                        darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"
                      } transition-colors text-sm font-medium`}
                    >
                      <Eye className="w-4 h-4" />
                      Detalhes
                    </button>
                    <button
                      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg ${
                        darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"
                      } transition-colors text-sm font-medium`}
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors text-sm font-medium"
                    >
                      <Wrench className="w-4 h-4" />
                      Manutenção
                    </button>
                    <button
                      onClick={() => handleRemove(vehicle.id)}
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Botão flutuante para adicionar veículo */}
      <button
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 z-50"
        title="Adicionar Veículo"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modal de detalhes do veículo */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
            {/* Header do modal */}
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {selectedVehicle.brand} {selectedVehicle.model}
                </h2>
                <p className="text-orange-100">{selectedVehicle.license_plate}</p>
              </div>
              <button
                onClick={() => setSelectedVehicle(null)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Conteúdo do modal */}
            <div className="p-6">
              {/* Foto */}
              {selectedVehicle.photo_url && (
                <div className="mb-6 rounded-lg overflow-hidden">
                  <img
                    src={selectedVehicle.photo_url}
                    alt={`${selectedVehicle.brand} ${selectedVehicle.model}`}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              {/* Informações detalhadas */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>Ano</p>
                  <p className="font-semibold">{selectedVehicle.year}</p>
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>Motor</p>
                  <p className="font-semibold">{selectedVehicle.engine}</p>
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>Kilometragem</p>
                  <p className="font-semibold">{formatNumber(selectedVehicle.km)} km</p>
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>Combustível</p>
                  <p className="font-semibold">{selectedVehicle.fuel}</p>
                </div>
                {selectedVehicle.vin && (
                  <div className="col-span-2">
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>VIN</p>
                    <p className="font-mono text-sm">{selectedVehicle.vin}</p>
                  </div>
                )}
                {selectedVehicle.notes && (
                  <div className="col-span-2">
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>Notas</p>
                    <p className="text-sm">{selectedVehicle.notes}</p>
                  </div>
                )}
              </div>

              {/* Histórico de manutenções */}
              <div className={`${darkMode ? "bg-gray-700" : "bg-gray-50"} rounded-lg p-4`}>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-500" />
                  Histórico de Manutenções
                </h3>
                {selectedVehicle.maintenances.length === 0 ? (
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} text-center py-4`}>
                    Nenhuma manutenção registada
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedVehicle.maintenances.map((maintenance) => (
                      <div
                        key={maintenance.id}
                        className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-lg p-4`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold">{maintenance.type}</p>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              {maintenance.description}
                            </p>
                          </div>
                          <span className="text-orange-500 font-bold">€{maintenance.cost.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            {formatDate(maintenance.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Settings className="w-4 h-4 text-gray-400" />
                            {formatNumber(maintenance.km)} km
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de adicionar veículo (placeholder) */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl max-w-2xl w-full p-6 shadow-2xl`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Adicionar Veículo</h2>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-center py-8`}>
              Formulário de cadastro será implementado aqui
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
