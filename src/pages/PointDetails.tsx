import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { CollectionPoint } from '../types/index';
import { api } from '../services/api';
import 'leaflet/dist/leaflet.css';

const PointDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [point, setPoint] = useState<CollectionPoint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPoint = async () => {
      setLoading(true);
      try {
        if (id) {
          const pointData = await api.getCollectionPointById(parseInt(id));
          if (pointData) {
            setPoint(pointData);
          } else {
            setError('Ponto de coleta não encontrado');
          }
        }
      } catch (err) {
        setError('Erro ao carregar dados do ponto de coleta');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPoint();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <p className="text-xl">Carregando informações...</p>
      </div>
    );
  }

  if (error || !point) {
    return (
      <div className="container mx-auto px-4 py-8 flex flex-col justify-center items-center min-h-[60vh]">
        <p className="text-xl text-red-600 mb-4">{error || 'Ponto de coleta não encontrado'}</p>
        <Link to="/pontos" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
          Voltar para lista de pontos
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/pontos" className="text-green-600 hover:underline flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Voltar para lista de pontos
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="relative h-64 md:h-80">
          <img 
            src={`${point.image}?w=1200&h=400&fit=crop`} 
            alt={point.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <h1 className="text-3xl font-bold text-white">{point.name}</h1>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-semibold mb-4">Sobre este ponto</h2>
              <p className="text-gray-700 mb-6">{point.description}</p>

              <h3 className="text-xl font-semibold mb-3">Tipos de resíduos aceitos</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {point.wasteTypes.map((type) => (
                  <span key={type.id} className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    {type.icon} {type.name}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-semibold mb-3">Localização</h3>
              <div className="h-[300px] rounded-lg overflow-hidden mb-6">
                <MapContainer 
                  center={[point.latitude, point.longitude]} 
                  zoom={15} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[point.latitude, point.longitude]} />
                </MapContainer>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Informações de contato</h3>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700">Endereço</h4>
                <p className="text-gray-600">{point.address}</p>
                <p className="text-gray-600">{point.city}, {point.state}</p>
                <p className="text-gray-600">{point.zipCode}</p>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700">Telefone</h4>
                <p className="text-gray-600">{point.phone}</p>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700">Email</h4>
                <p className="text-gray-600">{point.email}</p>
              </div>
              
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${point.latitude},${point.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 text-white text-center py-3 rounded-md hover:bg-green-700 transition-colors"
              >
                Como chegar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PointDetails;