import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { CollectionPoint, WasteType } from '../types/index';
import { api } from '../services/api';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Corrigir o ícone do Leaflet
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const CollectionPoints = () => {
  const [points, setPoints] = useState<CollectionPoint[]>([]);
  const [wasteTypes, setWasteTypes] = useState<WasteType[]>([]);
  const [selectedType, setSelectedType] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapCenter] = useState<[number, number]>([-23.5505, -46.6333]); // São Paulo

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const types = await api.getWasteTypes();
        setWasteTypes(types);

        let pointsData;
        if (selectedType !== null) {
          pointsData = await api.filterPointsByWasteType(selectedType);
        } else {
          pointsData = await api.getCollectionPoints();
        }
        setPoints(pointsData);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedType]);

  const handleFilterChange = (typeId: number | null) => {
    setSelectedType(typeId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Pontos de Coleta</h1>

      {/* Filtros */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Filtrar por tipo de resíduo</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange(null)}
            className={`px-4 py-2 rounded-full ${selectedType === null ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'}`}
          >
            Todos
          </button>
          {wasteTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => handleFilterChange(type.id)}
              className={`px-4 py-2 rounded-full ${selectedType === type.id ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'}`}
            >
              {type.icon} {type.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mapa */}
      <div className="mb-8 h-[500px] rounded-lg overflow-hidden shadow-lg">
        <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {points.map((point) => (
            <Marker 
              key={point.id} 
              position={[point.latitude, point.longitude]}
            >
              <Popup>
                <div>
                  <h3 className="font-bold">{point.name}</h3>
                  <p className="text-sm">{point.address}, {point.city}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {point.wasteTypes.map((type) => (
                      <span key={type.id} className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        {type.icon} {type.name}
                      </span>
                    ))}
                  </div>
                  <Link 
                    to={`/pontos/${point.id}`} 
                    className="mt-2 block text-sm text-green-600 hover:underline"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Lista de Pontos */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Lista de Pontos de Coleta</h2>
        {loading ? (
          <p>Carregando pontos de coleta...</p>
        ) : points.length === 0 ? (
          <p>Nenhum ponto de coleta encontrado para o filtro selecionado.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {points.map((point) => (
              <div key={point.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={`${point.image}?w=600&h=300&fit=crop`} 
                  alt={point.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{point.name}</h3>
                  <p className="text-gray-600 mb-2">{point.address}, {point.city}</p>
                  <div className="mb-4 flex flex-wrap gap-1">
                    {point.wasteTypes.map((type) => (
                      <span key={type.id} className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        {type.icon} {type.name}
                      </span>
                    ))}
                  </div>
                  <Link 
                    to={`/pontos/${point.id}`} 
                    className="block w-full text-center bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPoints;