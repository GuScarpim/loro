import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Activity, MessageSquare, Zap, Clock, Globe, TrendingUp, Users, Cpu } from "lucide-react";

// Dados mockados para mensagens ao longo do tempo
const messageData = [
  { time: "09:00", messages: 45, tokens: 12500 },
  { time: "10:00", messages: 78, tokens: 23400 },
  { time: "11:00", messages: 92, tokens: 31200 },
  { time: "12:00", messages: 65, tokens: 19500 },
  { time: "13:00", messages: 134, tokens: 45600 },
  { time: "14:00", messages: 156, tokens: 52800 },
  { time: "15:00", messages: 189, tokens: 64200 },
  { time: "16:00", messages: 203, tokens: 71050 },
];

// Dados de mensagens por modelo
const modelData = [
  { model: "GPT-4", messages: 342, percentage: 35 },
  { model: "Claude 3", messages: 278, percentage: 28 },
  { model: "Gemini Pro", messages: 189, percentage: 19 },
  { model: "GPT-3.5", messages: 145, percentage: 15 },
  { model: "Outros", messages: 32, percentage: 3 },
];

// Dados de uso por país
const countryData = [
  { country: "Brasil", users: 445, percentage: 62 },
  { country: "Estados Unidos", users: 124, percentage: 17 },
  { country: "Portugal", users: 67, percentage: 9 },
  { country: "Argentina", users: 45, percentage: 6 },
  { country: "Outros", users: 42, percentage: 6 },
];

// Cores para gráficos
const COLORS = ['#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

function MetricCard({ title, value, subtitle, icon, trend, trendUp = true }: MetricCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 mb-2">{title}</p>
          <p className="text-4xl font-bold text-gray-900 mb-1">{value}</p>
          <p className="text-sm text-gray-600">{subtitle}</p>
        </div>
        <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
          {icon}
        </div>
      </div>
      {trend && (
        <div className={`mt-4 flex items-center gap-1 text-sm ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          <TrendingUp className={`w-4 h-4 ${!trendUp && 'rotate-180'}`} />
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}

export function ConventionDashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Atualizar hora a cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calcular métricas totais
  const totalMessages = 986;
  const totalTokens = 320650;
  const avgTokensPerMessage = Math.round(totalTokens / totalMessages);
  const totalActiveUsers = 723;
  const avgSessionTime = "12m 34s";
  const uptime = "99.8%";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-12 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">KHON</span>
            <span className="text-2xl font-bold text-teal-500">.AI</span>
            <span className="px-2 py-1 bg-teal-500 text-white text-xs font-semibold rounded">
              PRO
            </span>
          </div>
          <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Executivo - Convenção Waiken</h1>
            <p className="text-sm text-gray-500 mt-1">
              {currentTime.toLocaleDateString('pt-BR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })} • {currentTime.toLocaleTimeString('pt-BR')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-12 py-8">
        {/* Métricas Principais */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total de Mensagens"
            value={totalMessages.toLocaleString('pt-BR')}
            subtitle="Desde início do evento"
            icon={<MessageSquare className="w-6 h-6" />}
            trend="+24% vs hora anterior"
            trendUp={true}
          />
          <MetricCard
            title="Tokens Processados"
            value={totalTokens.toLocaleString('pt-BR')}
            subtitle="Consumo total acumulado"
            icon={<Zap className="w-6 h-6" />}
            trend="+18% vs hora anterior"
            trendUp={true}
          />
          <MetricCard
            title="Média Tokens/Msg"
            value={avgTokensPerMessage.toString()}
            subtitle="Eficiência por mensagem"
            icon={<Activity className="w-6 h-6" />}
            trend="-3% vs média geral"
            trendUp={false}
          />
          <MetricCard
            title="Usuários Ativos"
            value={totalActiveUsers.toString()}
            subtitle="Conectados agora"
            icon={<Users className="w-6 h-6" />}
            trend="+31% vs hora anterior"
            trendUp={true}
          />
        </div>

        {/* Segunda linha de métricas */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Tempo Médio de Sessão"
            value={avgSessionTime}
            subtitle="Por usuário ativo"
            icon={<Clock className="w-6 h-6" />}
          />
          <MetricCard
            title="Uptime do Sistema"
            value={uptime}
            subtitle="Disponibilidade total"
            icon={<Activity className="w-6 h-6" />}
          />
          <MetricCard
            title="Países Conectados"
            value="5"
            subtitle="Regiões diferentes"
            icon={<Globe className="w-6 h-6" />}
          />
          <MetricCard
            title="Modelos Ativos"
            value="8"
            subtitle="LLMs disponíveis"
            icon={<Cpu className="w-6 h-6" />}
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Mensagens ao Longo do Tempo */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Mensagens ao Longo do Tempo</h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={messageData}>
                <defs>
                  <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="messages" 
                  stroke="#14b8a6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorMessages)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Tokens ao Longo do Tempo */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Consumo de Tokens</h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={messageData}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="tokens" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorTokens)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráficos de Distribuição */}
        <div className="grid grid-cols-2 gap-6">
          {/* Mensagens por Modelo */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Distribuição por Modelo de IA</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={modelData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis 
                  dataKey="model" 
                  type="category" 
                  width={100}
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Bar dataKey="messages" radius={[0, 8, 8, 0]}>
                  {modelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Uso por País */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Usuários por Região</h3>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="50%" height={320}>
                <PieChart>
                  <Pie
                    data={countryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="users"
                  >
                    {countryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="flex-1 space-y-3">
                {countryData.map((item, index) => (
                  <div key={item.country} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm text-gray-700">{item.country}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900">{item.users}</span>
                      <span className="text-xs text-gray-500 w-12 text-right">{item.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            POWERED BY <span className="text-gray-600 font-semibold">OVERLABS</span> • Atualização automática a cada 30 segundos
          </p>
        </div>
      </div>
    </div>
  );
}
