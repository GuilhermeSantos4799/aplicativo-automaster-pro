"use client";

import { useState } from "react";
import { ArrowLeft, Car, Plus, AlertCircle, Calendar, MapPin, FileText, Camera, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface MotoristasDashboardProps {
  onBack: () => void;
}

export default function MotoristasDashboard({ onBack }: MotoristasDashboardProps) {
  const [showAddVehicle, setShowAddVehicle] = useState(false);

  // Dados de exemplo
  const vehicles = [
    { id: 1, marca: "BMW", modelo: "320d", ano: 2019, matricula: "AB-12-CD", km: 85000 },
    { id: 2, marca: "Volkswagen", modelo: "Golf GTI", ano: 2021, matricula: "EF-34-GH", km: 42000 },
  ];

  const maintenances = [
    { id: 1, type: "Troca de Óleo", date: "2024-01-15", vehicle: "BMW 320d", status: "Concluído" },
    { id: 2, type: "Pastilhas de Travão", date: "2024-02-20", vehicle: "Golf GTI", status: "Agendado" },
  ];

  const alerts = [
    { id: 1, message: "Troca de óleo em 2.000 km", vehicle: "BMW 320d", priority: "medium" },
    { id: 2, message: "Revisão dos 50.000 km próxima", vehicle: "Golf GTI", priority: "high" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={onBack} className="text-slate-400 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Área do Motorista</h1>
                  <p className="text-xs text-slate-400">Gerir veículos e manutenções</p>
                </div>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Bell className="w-4 h-4 mr-2" />
              Notificações
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="veiculos" className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800">
            <TabsTrigger value="veiculos" className="data-[state=active]:bg-blue-600">
              <Car className="w-4 h-4 mr-2" />
              Meus Veículos
            </TabsTrigger>
            <TabsTrigger value="manutencoes" className="data-[state=active]:bg-blue-600">
              <FileText className="w-4 h-4 mr-2" />
              Manutenções
            </TabsTrigger>
            <TabsTrigger value="alertas" className="data-[state=active]:bg-blue-600">
              <AlertCircle className="w-4 h-4 mr-2" />
              Alertas
            </TabsTrigger>
            <TabsTrigger value="diagnostico" className="data-[state=active]:bg-blue-600">
              <Camera className="w-4 h-4 mr-2" />
              Diagnóstico
            </TabsTrigger>
            <TabsTrigger value="oficinas" className="data-[state=active]:bg-blue-600">
              <MapPin className="w-4 h-4 mr-2" />
              Oficinas
            </TabsTrigger>
          </TabsList>

          {/* Veículos Tab */}
          <TabsContent value="veiculos" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Meus Veículos</h2>
              <Button onClick={() => setShowAddVehicle(!showAddVehicle)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Veículo
              </Button>
            </div>

            {showAddVehicle && (
              <Card className="bg-slate-900 border-slate-800 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Novo Veículo</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-slate-300">Marca</Label>
                    <Input placeholder="Ex: BMW" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Modelo</Label>
                    <Input placeholder="Ex: 320d" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Ano</Label>
                    <Input type="number" placeholder="2020" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Matrícula</Label>
                    <Input placeholder="AB-12-CD" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Motor</Label>
                    <Input placeholder="2.0 TDI" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Quilometragem</Label>
                    <Input type="number" placeholder="50000" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button className="bg-blue-600 hover:bg-blue-700">Guardar Veículo</Button>
                  <Button variant="outline" onClick={() => setShowAddVehicle(false)} className="border-slate-700 text-slate-300">
                    Cancelar
                  </Button>
                </div>
              </Card>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {vehicles.map((vehicle) => (
                <Card key={vehicle.id} className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 p-6 hover:border-blue-500 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Car className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{vehicle.marca} {vehicle.modelo}</h3>
                        <p className="text-slate-400 text-sm">{vehicle.matricula}</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-600">{vehicle.ano}</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Quilometragem:</span>
                      <span className="text-white font-semibold">{vehicle.km.toLocaleString()} km</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">Ver Detalhes</Button>
                    <Button size="sm" variant="outline" className="border-slate-700 text-slate-300">Editar</Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Manutenções Tab */}
          <TabsContent value="manutencoes" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Histórico de Manutenções</h2>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova Manutenção
              </Button>
            </div>

            <div className="space-y-4">
              {maintenances.map((maintenance) => (
                <Card key={maintenance.id} className="bg-slate-900 border-slate-800 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-500/20 rounded-lg">
                        <FileText className="w-6 h-6 text-orange-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{maintenance.type}</h3>
                        <p className="text-slate-400 text-sm">{maintenance.vehicle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={maintenance.status === "Concluído" ? "bg-green-600" : "bg-yellow-600"}>
                        {maintenance.status}
                      </Badge>
                      <p className="text-slate-400 text-sm mt-1">{maintenance.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Alertas Tab */}
          <TabsContent value="alertas" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Alertas Automáticos</h2>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <Card key={alert.id} className={`border-l-4 p-6 ${
                  alert.priority === "high" ? "bg-red-950/30 border-red-500" : "bg-yellow-950/30 border-yellow-500"
                }`}>
                  <div className="flex items-start gap-4">
                    <AlertCircle className={`w-6 h-6 ${alert.priority === "high" ? "text-red-400" : "text-yellow-400"}`} />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{alert.message}</h3>
                      <p className="text-slate-400 text-sm mt-1">{alert.vehicle}</p>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Calendar className="w-4 h-4 mr-2" />
                      Agendar
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Diagnóstico Tab */}
          <TabsContent value="diagnostico" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Diagnóstico por Sintomas</h2>
            <Card className="bg-slate-900 border-slate-800 p-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-slate-300">Selecione o veículo</Label>
                  <select className="w-full mt-2 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white">
                    <option>BMW 320d - AB-12-CD</option>
                    <option>Golf GTI - EF-34-GH</option>
                  </select>
                </div>
                <div>
                  <Label className="text-slate-300">Descreva o problema</Label>
                  <textarea 
                    className="w-full mt-2 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white h-32"
                    placeholder="Ex: Barulho estranho ao travar, vibração no volante..."
                  />
                </div>
                <div>
                  <Label className="text-slate-300">Anexar fotos/vídeos</Label>
                  <div className="mt-2 border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                    <Camera className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                    <p className="text-slate-400">Clique para adicionar ficheiros</p>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Enviar para Análise
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Oficinas Tab */}
          <TabsContent value="oficinas" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Oficinas Próximas</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="bg-slate-900 border-slate-800 p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-orange-500/20 rounded-lg">
                      <MapPin className="w-6 h-6 text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">Oficina AutoMaster {i}</h3>
                      <p className="text-slate-400 text-sm mt-1">Rua Exemplo, {i}00 - Lisboa</p>
                      <p className="text-slate-500 text-xs mt-2">2.{i} km de distância</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">Ver no Mapa</Button>
                    <Button size="sm" variant="outline" className="border-slate-700 text-slate-300">
                      <Calendar className="w-4 h-4 mr-2" />
                      Agendar
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
