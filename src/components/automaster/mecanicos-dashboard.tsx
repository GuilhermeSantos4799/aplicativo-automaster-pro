"use client";

import { useState } from "react";
import { ArrowLeft, Wrench, Plus, FileText, Package, Users, TrendingUp, Calendar, Euro, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface MecanicosDashboardProps {
  onBack: () => void;
}

export default function MecanicosDashboard({ onBack }: MecanicosDashboardProps) {
  const [showNewOS, setShowNewOS] = useState(false);

  // Dados de exemplo
  const ordensServico = [
    { id: "OS-001", cliente: "João Silva", veiculo: "BMW 320d", servico: "Troca de óleo + filtros", status: "Em andamento", valor: 150 },
    { id: "OS-002", cliente: "Maria Santos", veiculo: "Golf GTI", servico: "Pastilhas de travão", status: "Aguardando aprovação", valor: 280 },
    { id: "OS-003", cliente: "Pedro Costa", veiculo: "Audi A4", servico: "Revisão completa", status: "Concluído", valor: 450 },
  ];

  const estoque = [
    { id: 1, nome: "Óleo Motor 5W30", quantidade: 24, minimo: 10, status: "ok" },
    { id: 2, nome: "Filtro de Óleo", quantidade: 8, minimo: 15, status: "baixo" },
    { id: 3, nome: "Pastilhas Travão", quantidade: 12, minimo: 8, status: "ok" },
    { id: 4, nome: "Correia Distribuição", quantidade: 3, minimo: 5, status: "baixo" },
  ];

  const stats = [
    { label: "Faturamento Mensal", value: "€12.450", icon: Euro, color: "from-green-500 to-emerald-600" },
    { label: "OS Ativas", value: "18", icon: FileText, color: "from-blue-500 to-cyan-600" },
    { label: "Clientes Ativos", value: "47", icon: Users, color: "from-orange-500 to-amber-600" },
    { label: "Taxa Conclusão", value: "94%", icon: TrendingUp, color: "from-purple-500 to-pink-600" },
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
                <div className="p-2 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Área do Mecânico</h1>
                  <p className="text-xs text-slate-400">Gestão de oficina profissional</p>
                </div>
              </div>
            </div>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Calendar className="w-4 h-4 mr-2" />
              Agenda
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 p-6">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-slate-400 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="ordens" className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800">
            <TabsTrigger value="ordens" className="data-[state=active]:bg-orange-600">
              <FileText className="w-4 h-4 mr-2" />
              Ordens de Serviço
            </TabsTrigger>
            <TabsTrigger value="estoque" className="data-[state=active]:bg-orange-600">
              <Package className="w-4 h-4 mr-2" />
              Estoque
            </TabsTrigger>
            <TabsTrigger value="clientes" className="data-[state=active]:bg-orange-600">
              <Users className="w-4 h-4 mr-2" />
              Clientes
            </TabsTrigger>
            <TabsTrigger value="faturamento" className="data-[state=active]:bg-orange-600">
              <Euro className="w-4 h-4 mr-2" />
              Faturamento
            </TabsTrigger>
          </TabsList>

          {/* Ordens de Serviço Tab */}
          <TabsContent value="ordens" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Ordens de Serviço</h2>
              <Button onClick={() => setShowNewOS(!showNewOS)} className="bg-orange-600 hover:bg-orange-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova OS
              </Button>
            </div>

            {showNewOS && (
              <Card className="bg-slate-900 border-slate-800 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Nova Ordem de Serviço</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-slate-300">Cliente</Label>
                    <Input placeholder="Nome do cliente" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Veículo</Label>
                    <Input placeholder="Marca e modelo" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Matrícula</Label>
                    <Input placeholder="AB-12-CD" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Quilometragem</Label>
                    <Input type="number" placeholder="50000" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-slate-300">Serviços a realizar</Label>
                    <textarea 
                      className="w-full mt-2 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white h-24"
                      placeholder="Descreva os serviços..."
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300">Valor Estimado (€)</Label>
                    <Input type="number" placeholder="150.00" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-slate-300">Prazo Estimado</Label>
                    <Input type="date" className="bg-slate-800 border-slate-700 text-white" />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button className="bg-orange-600 hover:bg-orange-700">Criar OS</Button>
                  <Button variant="outline" onClick={() => setShowNewOS(false)} className="border-slate-700 text-slate-300">
                    Cancelar
                  </Button>
                </div>
              </Card>
            )}

            <div className="space-y-4">
              {ordensServico.map((os) => (
                <Card key={os.id} className="bg-slate-900 border-slate-800 p-6 hover:border-orange-500 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-500/20 rounded-lg">
                        <FileText className="w-6 h-6 text-orange-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-bold text-white">{os.id}</h3>
                          <Badge className={
                            os.status === "Concluído" ? "bg-green-600" :
                            os.status === "Em andamento" ? "bg-blue-600" :
                            "bg-yellow-600"
                          }>
                            {os.status}
                          </Badge>
                        </div>
                        <p className="text-slate-400 text-sm mt-1">{os.cliente} - {os.veiculo}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">€{os.valor}</p>
                    </div>
                  </div>
                  <p className="text-slate-300 mb-4">{os.servico}</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">Ver Detalhes</Button>
                    <Button size="sm" variant="outline" className="border-slate-700 text-slate-300">Editar</Button>
                    {os.status === "Aguardando aprovação" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 ml-auto">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Aprovar
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Estoque Tab */}
          <TabsContent value="estoque" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Controlo de Estoque</h2>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Peça
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {estoque.map((item) => (
                <Card key={item.id} className={`p-6 border-l-4 ${
                  item.status === "baixo" ? "bg-red-950/30 border-red-500" : "bg-slate-900 border-green-500"
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg ${
                        item.status === "baixo" ? "bg-red-500/20" : "bg-green-500/20"
                      }`}>
                        <Package className={`w-6 h-6 ${
                          item.status === "baixo" ? "text-red-400" : "text-green-400"
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{item.nome}</h3>
                        <p className="text-slate-400 text-sm">Mínimo: {item.minimo} unidades</p>
                      </div>
                    </div>
                    <Badge className={item.status === "baixo" ? "bg-red-600" : "bg-green-600"}>
                      {item.quantidade} un.
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-slate-700 text-slate-300">
                      Entrada
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-slate-700 text-slate-300">
                      Saída
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Clientes Tab */}
          <TabsContent value="clientes" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Gestão de Clientes</h2>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="w-4 h-4 mr-2" />
                Novo Cliente
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="bg-slate-900 border-slate-800 p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                      <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">Cliente {i}</h3>
                      <p className="text-slate-400 text-sm">cliente{i}@email.com</p>
                      <p className="text-slate-500 text-xs mt-2">+351 91{i} 234 567</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Veículos:</span>
                      <span className="text-white font-semibold">{i}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-slate-400">Serviços:</span>
                      <span className="text-white font-semibold">{i * 3}</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-4 bg-orange-600 hover:bg-orange-700">
                    Ver Histórico
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Faturamento Tab */}
          <TabsContent value="faturamento" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Dashboard de Faturamento</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700 p-6">
                <Euro className="w-8 h-8 text-green-400 mb-3" />
                <p className="text-green-200 text-sm">Faturamento Mensal</p>
                <p className="text-3xl font-bold text-white mt-2">€12.450</p>
                <p className="text-green-300 text-xs mt-2">+18% vs mês anterior</p>
              </Card>

              <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700 p-6">
                <Clock className="w-8 h-8 text-blue-400 mb-3" />
                <p className="text-blue-200 text-sm">Serviços Concluídos</p>
                <p className="text-3xl font-bold text-white mt-2">47</p>
                <p className="text-blue-300 text-xs mt-2">Este mês</p>
              </Card>

              <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700 p-6">
                <TrendingUp className="w-8 h-8 text-purple-400 mb-3" />
                <p className="text-purple-200 text-sm">Ticket Médio</p>
                <p className="text-3xl font-bold text-white mt-2">€265</p>
                <p className="text-purple-300 text-xs mt-2">Por serviço</p>
              </Card>
            </div>

            <Card className="bg-slate-900 border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Últimas Transações</h3>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-500/20 rounded">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">OS-00{i}</p>
                        <p className="text-slate-400 text-sm">Cliente {i}</p>
                      </div>
                    </div>
                    <p className="text-green-400 font-bold">€{150 + i * 50}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
