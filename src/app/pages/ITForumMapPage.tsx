import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Map,
  MapPin,
  Navigation,
  Clock,
  Utensils,
  Coffee,
  Wifi,
  Building2,
  ChevronRight,
  MessageSquare,
  Search,
  Info,
} from "lucide-react";

interface MapLocation {
  id: number;
  name: string;
  type: "booth" | "room" | "amenity" | "entrance";
  floor: string;
  description: string;
  coordinates: { x: number; y: number };
  hours?: string;
  icon: React.ReactNode;
}

export function ITForumMapPage() {
  const [selectedFloor, setSelectedFloor] = useState<string>("floor1");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  const floors = [
    { value: "floor1", label: "Piso 1 - Expo & Auditórios" },
    { value: "floor2", label: "Piso 2 - Workshops & Salas" },
    { value: "floor3", label: "Piso 3 - Networking & Food Court" },
  ];

  const locations: MapLocation[] = [
    {
      id: 1,
      name: "Stand A10 - TechCorp",
      type: "booth",
      floor: "floor1",
      description: "Stand da TechCorp com demonstrações de IA e Machine Learning",
      coordinates: { x: 20, y: 30 },
      hours: "09:00 - 18:00",
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 2,
      name: "Stand B05 - CyberSafe",
      type: "booth",
      floor: "floor1",
      description: "Stand da CyberSafe com soluções de segurança cibernética",
      coordinates: { x: 40, y: 30 },
      hours: "09:00 - 18:00",
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 3,
      name: "Auditório Principal - Sala A",
      type: "room",
      floor: "floor1",
      description: "Palestras principais e keynotes",
      coordinates: { x: 70, y: 20 },
      hours: "09:00 - 18:00",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 4,
      name: "Auditório Principal - Sala B",
      type: "room",
      floor: "floor1",
      description: "Palestras técnicas e painéis",
      coordinates: { x: 70, y: 40 },
      hours: "09:00 - 18:00",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 5,
      name: "Entrada Principal",
      type: "entrance",
      floor: "floor1",
      description: "Credenciamento e recepção",
      coordinates: { x: 10, y: 50 },
      hours: "08:00 - 19:00",
      icon: <Navigation className="w-4 h-4" />,
    },
    {
      id: 6,
      name: "Sala de Workshops 201",
      type: "room",
      floor: "floor2",
      description: "Workshops práticos e hands-on",
      coordinates: { x: 30, y: 25 },
      hours: "10:00 - 17:00",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 7,
      name: "Sala de Workshops 202",
      type: "room",
      floor: "floor2",
      description: "Sessões técnicas e treinamentos",
      coordinates: { x: 50, y: 25 },
      hours: "10:00 - 17:00",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 8,
      name: "Coffee Break Area",
      type: "amenity",
      floor: "floor3",
      description: "Área de café e refreshments",
      coordinates: { x: 25, y: 30 },
      hours: "08:00 - 18:00",
      icon: <Coffee className="w-4 h-4" />,
    },
    {
      id: 9,
      name: "Food Court",
      type: "amenity",
      floor: "floor3",
      description: "Praça de alimentação com diversas opções",
      coordinates: { x: 60, y: 30 },
      hours: "11:00 - 15:00",
      icon: <Utensils className="w-4 h-4" />,
    },
    {
      id: 10,
      name: "Networking Lounge",
      type: "amenity",
      floor: "floor3",
      description: "Espaço para networking e conversas",
      coordinates: { x: 40, y: 50 },
      hours: "09:00 - 18:00",
      icon: <Wifi className="w-4 h-4" />,
    },
  ];

  const filteredLocations = locations.filter((location) => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFloor = location.floor === selectedFloor;
    return matchesSearch && matchesFloor;
  });

  const getLocationTypeColor = (type: string) => {
    switch (type) {
      case "booth":
        return "bg-blue-100 text-blue-700";
      case "room":
        return "bg-teal-100 text-teal-700";
      case "amenity":
        return "bg-purple-100 text-purple-700";
      case "entrance":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getLocationTypeLabel = (type: string) => {
    switch (type) {
      case "booth":
        return "Stand";
      case "room":
        return "Sala/Auditório";
      case "amenity":
        return "Comodidade";
      case "entrance":
        return "Entrada";
      default:
        return type;
    }
  };

  const handleNavigate = (location: MapLocation) => {
    setSelectedLocation(location);
    console.log(`Navegar para: ${location.name}`);
  };

  const handleAskKhon = () => {
    console.log("Abrir chat do Khon.ai para dúvidas sobre o mapa");
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Mapa do Evento"
          subtitle="Encontre facilmente stands, salas e comodidades do IT Forum 2025"
        />
      </div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">50+ Stands</p>
              <p className="text-xs text-gray-600">Empresas expositoras</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">8 Salas</p>
              <p className="text-xs text-gray-600">Auditórios e workshops</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Coffee className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">3 Áreas</p>
              <p className="text-xs text-gray-600">Coffee e alimentação</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <button
            onClick={handleAskKhon}
            className="w-full p-4 flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-teal-200 transition-colors">
              <MessageSquare className="w-5 h-5 text-teal-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">
                Perguntar ao Khon.ai
              </p>
              <p className="text-xs text-gray-600">Ajuda com localização</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600" />
          </button>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Visualization */}
        <div className="lg:col-span-2">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Visualização do Mapa
                </h3>
                <select
                  value={selectedFloor}
                  onChange={(e) => setSelectedFloor(e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                >
                  {floors.map((floor) => (
                    <option key={floor.value} value={floor.value}>
                      {floor.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Map Container */}
              <div className="relative w-full h-[500px] bg-gray-100 rounded-lg border-2 border-gray-200 overflow-hidden">
                {/* Map Background */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Map className="w-32 h-32 text-gray-300" />
                </div>

                {/* Location Markers */}
                {filteredLocations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleNavigate(location)}
                    className={`absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-125 ${
                      selectedLocation?.id === location.id
                        ? "bg-teal-500 text-white ring-4 ring-teal-200"
                        : "bg-white text-gray-700 hover:bg-teal-50"
                    }`}
                    style={{
                      left: `${location.coordinates.x}%`,
                      top: `${location.coordinates.y}%`,
                    }}
                    title={location.name}
                  >
                    {location.icon}
                  </button>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
                  <p className="text-xs font-semibold text-gray-900 mb-2">
                    Legenda
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Stands</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Salas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                      <span className="text-xs text-gray-700">Comodidades</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Location Info */}
              {selectedLocation && (
                <div className="mt-4 p-4 bg-teal-50 rounded-lg border border-teal-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {selectedLocation.name}
                      </h4>
                      <p className="text-xs text-gray-600 mb-2">
                        {selectedLocation.description}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 ${getLocationTypeColor(
                        selectedLocation.type
                      )} text-xs font-medium rounded`}
                    >
                      {getLocationTypeLabel(selectedLocation.type)}
                    </span>
                  </div>
                  {selectedLocation.hours && (
                    <div className="flex items-center gap-2 text-xs text-gray-700">
                      <Clock className="w-3 h-3" />
                      <span>Horário: {selectedLocation.hours}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Locations List */}
        <div className="lg:col-span-1">
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Locais
              </h3>

              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar local..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredLocations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleNavigate(location)}
                    className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                      selectedLocation?.id === location.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 ${getLocationTypeColor(
                          location.type
                        )} rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        {location.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 mb-1">
                          {location.name}
                        </h4>
                        {location.hours && (
                          <p className="text-xs text-gray-600 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {location.hours}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Help Card */}
          <Card className="mt-6">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Info className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Precisa de Ajuda?
                </h3>
              </div>
              <p className="text-xs text-gray-600 mb-4">
                Não consegue encontrar um local? Pergunte ao Khon.ai!
              </p>
              <button
                onClick={handleAskKhon}
                className="w-full px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Perguntar ao Khon.ai
              </button>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
