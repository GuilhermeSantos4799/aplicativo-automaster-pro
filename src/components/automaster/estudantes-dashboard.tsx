"use client";

import { useState } from "react";
import { ArrowLeft, GraduationCap, Book, Video, FileText, Award, Play, CheckCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface EstudantesDashboardProps {
  onBack: () => void;
}

export default function EstudantesDashboard({ onBack }: EstudantesDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Dados de exemplo
  const catalogoTecnico = [
    { id: 1, titulo: "Torques de Aperto - Motores Diesel", categoria: "Especificações", icon: FileText },
    { id: 2, titulo: "Capacidades de Fluidos", categoria: "Especificações", icon: FileText },
    { id: 3, titulo: "Diagramas Elétricos - Sistema de Ignição", categoria: "Elétrica", icon: FileText },
    { id: 4, titulo: "Peças Equivalentes - Filtros", categoria: "Peças", icon: FileText },
  ];

  const videos = [
    { id: 1, titulo: "Troca de Correia de Distribuição", duracao: "15:30", views: "12.5k", thumbnail: "🎬" },
    { id: 2, titulo: "Diagnóstico de Sistema de Travagem", duracao: "22:15", views: "8.2k", thumbnail: "🎬" },
    { id: 3, titulo: "Manutenção de Sistema de Arrefecimento", duracao: "18:45", views: "15.1k", thumbnail: "🎬" },
    { id: 4, titulo: "Substituição de Embraiagem", duracao: "28:00", views: "20.3k", thumbnail: "🎬" },
  ];

  const quizzes = [
    { id: 1, titulo: "Fundamentos de Mecânica", questoes: 20, progresso: 75, concluido: false },
    { id: 2, titulo: "Sistema de Travagem", questoes: 15, progresso: 100, concluido: true },
    { id: 3, titulo: "Motor e Combustão", questoes: 25, progresso: 40, concluido: false },
    { id: 4, titulo: "Sistema Elétrico", questoes: 18, progresso: 0, concluido: false },
  ];

  const conquistas = [
    { id: 1, titulo: "Primeiro Quiz Completo", descricao: "Completou o primeiro questionário", desbloqueado: true },
    { id: 2, titulo: "Estudante Dedicado", descricao: "Assistiu 10 vídeos educativos", desbloqueado: true },
    { id: 3, titulo: "Mestre em Travões", descricao: "100% no quiz de Sistema de Travagem", desbloqueado: true },
    { id: 4, titulo: "Especialista em Motores", descricao: "Completar todos os quizzes de motores", desbloqueado: false },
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
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Área do Estudante</h1>
                  <p className="text-xs text-slate-400">Aprenda mecânica automóvel</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-slate-400">Nível</p>
                <p className="text-lg font-bold text-cyan-400">12</p>
              </div>
              <div className="p-2 bg-cyan-500/20 rounded-lg">
                <Award className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-cyan-900 to-cyan-800 border-cyan-700 p-6">
            <Book className="w-8 h-8 text-cyan-400 mb-3" />
            <p className="text-cyan-200 text-sm">Módulos Completos</p>
            <p className="text-3xl font-bold text-white mt-2">8/15</p>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-700 p-6">
            <Video className="w-8 h-8 text-blue-400 mb-3" />
            <p className="text-blue-200 text-sm">Vídeos Assistidos</p>
            <p className="text-3xl font-bold text-white mt-2">24</p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700 p-6">
            <FileText className="w-8 h-8 text-purple-400 mb-3" />
            <p className="text-purple-200 text-sm">Quizzes Completos</p>
            <p className="text-3xl font-bold text-white mt-2">12</p>
          </Card>

          <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700 p-6">
            <Award className="w-8 h-8 text-green-400 mb-3" />
            <p className="text-green-200 text-sm">Conquistas</p>
            <p className="text-3xl font-bold text-white mt-2">3/10</p>
          </Card>
        </div>

        <Tabs defaultValue="catalogo" className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800">
            <TabsTrigger value="catalogo" className="data-[state=active]:bg-cyan-600">
              <Book className="w-4 h-4 mr-2" />
              Catálogo Técnico
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-cyan-600">
              <Video className="w-4 h-4 mr-2" />
              Vídeos
            </TabsTrigger>
            <TabsTrigger value="quizzes" className="data-[state=active]:bg-cyan-600">
              <FileText className="w-4 h-4 mr-2" />
              Questionários
            </TabsTrigger>
            <TabsTrigger value="conquistas" className="data-[state=active]:bg-cyan-600">
              <Award className="w-4 h-4 mr-2" />
              Conquistas
            </TabsTrigger>
          </TabsList>

          {/* Catálogo Técnico Tab */}
          <TabsContent value="catalogo" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Catálogo Técnico</h2>
              <Input 
                placeholder="Pesquisar especificações, torques, diagramas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="md:w-96 bg-slate-800 border-slate-700 text-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {catalogoTecnico.map((item) => (
                <Card key={item.id} className="bg-slate-900 border-slate-800 p-6 hover:border-cyan-500 transition-all cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/30 transition-colors">
                      <item.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <Badge className="bg-slate-800 text-slate-300 mb-2">{item.categoria}</Badge>
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {item.titulo}
                      </h3>
                      <p className="text-slate-400 text-sm mt-2">
                        Especificações técnicas detalhadas e informações de referência
                      </p>
                    </div>
                  </div>
                  <Button size="sm" className="w-full mt-4 bg-cyan-600 hover:bg-cyan-700">
                    Consultar
                  </Button>
                </Card>
              ))}
            </div>

            {/* Seção de Peças Equivalentes */}
            <Card className="bg-slate-900 border-slate-800 p-6 mt-6">
              <h3 className="text-xl font-bold text-white mb-4">Peças Equivalentes e Alternativas</h3>
              <div className="space-y-3">
                {[
                  { original: "Bosch 0 986 452 044", equivalentes: ["Mann W 712/75", "Mahle OC 384", "Purflux LS867B"] },
                  { original: "Valeo 585085", equivalentes: ["LuK 624 3057 09", "Sachs 3000 951 301"] },
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-slate-800 rounded-lg">
                    <p className="text-slate-400 text-sm mb-2">Peça Original:</p>
                    <p className="text-white font-semibold mb-3">{item.original}</p>
                    <p className="text-slate-400 text-sm mb-2">Equivalentes:</p>
                    <div className="flex flex-wrap gap-2">
                      {item.equivalentes.map((eq, i) => (
                        <Badge key={i} className="bg-cyan-600">{eq}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Vídeos Tab */}
          <TabsContent value="videos" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Vídeos Educativos</h2>
              <Input 
                placeholder="Pesquisar vídeos..."
                className="md:w-96 bg-slate-800 border-slate-700 text-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {videos.map((video) => (
                <Card key={video.id} className="bg-slate-900 border-slate-800 overflow-hidden hover:border-cyan-500 transition-all group">
                  <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                    <span className="text-6xl">{video.thumbnail}</span>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="p-4 bg-cyan-600 rounded-full">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <Badge className="absolute top-3 right-3 bg-black/80">{video.duracao}</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {video.titulo}
                    </h3>
                    <p className="text-slate-400 text-sm">{video.views} visualizações</p>
                    <Button size="sm" className="w-full mt-4 bg-cyan-600 hover:bg-cyan-700">
                      <Play className="w-4 h-4 mr-2" />
                      Assistir Agora
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Questionários Tab */}
          <TabsContent value="quizzes" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Questionários e Simulados</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {quizzes.map((quiz) => (
                <Card key={quiz.id} className={`p-6 border-l-4 ${
                  quiz.concluido ? "bg-green-950/30 border-green-500" : "bg-slate-900 border-cyan-500"
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg ${
                        quiz.concluido ? "bg-green-500/20" : "bg-cyan-500/20"
                      }`}>
                        {quiz.concluido ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <FileText className="w-6 h-6 text-cyan-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{quiz.titulo}</h3>
                        <p className="text-slate-400 text-sm">{quiz.questoes} questões</p>
                      </div>
                    </div>
                    {quiz.concluido && (
                      <Badge className="bg-green-600">Completo</Badge>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Progresso</span>
                      <span className="text-white font-semibold">{quiz.progresso}%</span>
                    </div>
                    <Progress value={quiz.progresso} className="h-2" />
                  </div>

                  <Button 
                    size="sm" 
                    className={`w-full ${
                      quiz.concluido ? "bg-green-600 hover:bg-green-700" : "bg-cyan-600 hover:bg-cyan-700"
                    }`}
                  >
                    {quiz.concluido ? "Rever Respostas" : quiz.progresso > 0 ? "Continuar" : "Iniciar Quiz"}
                  </Button>
                </Card>
              ))}
            </div>

            {/* Simulado Completo */}
            <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-700 p-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-purple-500/20 rounded-xl">
                  <Award className="w-12 h-12 text-purple-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">Simulado de Certificação</h3>
                  <p className="text-purple-200 mb-4">
                    Teste completo com 100 questões cobrindo todos os módulos. Obtenha sua certificação AutoMaster!
                  </p>
                  <div className="flex items-center gap-4">
                    <Badge className="bg-purple-600">100 questões</Badge>
                    <Badge className="bg-purple-600">120 minutos</Badge>
                    <Badge className="bg-purple-600">Certificado incluído</Badge>
                  </div>
                  <Button className="mt-6 bg-white text-purple-900 hover:bg-purple-100">
                    <Lock className="w-4 h-4 mr-2" />
                    Desbloquear (Complete 80% dos módulos)
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Conquistas Tab */}
          <TabsContent value="conquistas" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Conquistas Desbloqueadas</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {conquistas.map((conquista) => (
                <Card key={conquista.id} className={`p-6 ${
                  conquista.desbloqueado 
                    ? "bg-gradient-to-br from-slate-900 to-slate-800 border-cyan-500" 
                    : "bg-slate-900/50 border-slate-800 opacity-60"
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-xl ${
                      conquista.desbloqueado 
                        ? "bg-gradient-to-br from-cyan-500 to-blue-600" 
                        : "bg-slate-800"
                    }`}>
                      {conquista.desbloqueado ? (
                        <Award className="w-8 h-8 text-white" />
                      ) : (
                        <Lock className="w-8 h-8 text-slate-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">{conquista.titulo}</h3>
                      <p className="text-slate-400 text-sm">{conquista.descricao}</p>
                      {conquista.desbloqueado && (
                        <Badge className="mt-3 bg-cyan-600">Desbloqueado</Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Progresso Geral */}
            <Card className="bg-slate-900 border-slate-800 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Progresso Geral de Aprendizagem</h3>
              <div className="space-y-4">
                {[
                  { categoria: "Fundamentos", progresso: 85 },
                  { categoria: "Sistema de Travagem", progresso: 100 },
                  { categoria: "Motor e Combustão", progresso: 60 },
                  { categoria: "Sistema Elétrico", progresso: 45 },
                  { categoria: "Transmissão", progresso: 30 },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">{item.categoria}</span>
                      <span className="text-white font-semibold">{item.progresso}%</span>
                    </div>
                    <Progress value={item.progresso} className="h-2" />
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
