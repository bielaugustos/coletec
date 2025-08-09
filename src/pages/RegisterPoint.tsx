import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { WasteType, MapPosition } from '../types/index';
import { api } from '../services/api';
import 'leaflet/dist/leaflet.css';

interface LocationMarkerProps {
  position: MapPosition;
  setPosition: (position: MapPosition) => void;
}

// Componente para selecionar localização no mapa
const LocationMarker = ({ position, setPosition }: LocationMarkerProps) => {
  useMapEvents({
    click(e) {
      setPosition({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng
      });
    },
  });

  return position ? (
    <Marker position={[position.latitude, position.longitude]} />
  ) : null;
};

const RegisterPoint = () => {
  const navigate = useNavigate();
  const [wasteTypes, setWasteTypes] = useState<WasteType[]>([]);
  const [selectedWasteTypes, setSelectedWasteTypes] = useState<number[]>([]);
  const [position, setPosition] = useState<MapPosition>({ latitude: -23.5505, longitude: -46.6333 }); // São Paulo
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
    image: 'https://images.unsplash.com/photo-1528323273322-d81458248d40' // Imagem padrão
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const loadWasteTypes = async () => {
      try {
        const types = await api.getWasteTypes();
        setWasteTypes(types);
      } catch (err) {
        console.error('Erro ao carregar tipos de resíduos:', err);
        setError('Não foi possível carregar os tipos de resíduos.');
      }
    };

    loadWasteTypes();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWasteTypeToggle = (typeId: number) => {
    setSelectedWasteTypes(prev => {
      if (prev.includes(typeId)) {
        return prev.filter(id => id !== typeId);
      } else {
        return [...prev, typeId];
      }
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validação básica
      if (!formData.name || !formData.address || !formData.city || !formData.state || selectedWasteTypes.length === 0) {
        throw new Error('Por favor, preencha todos os campos obrigatórios e selecione pelo menos um tipo de resíduo.');
      }

      // Preparar dados para envio
      const selectedTypes = wasteTypes.filter(type => selectedWasteTypes.includes(type.id));
      
      const pointData = {
        ...formData,
        latitude: position.latitude,
        longitude: position.longitude,
        wasteTypes: selectedTypes
      };

      // Enviar para a API
      await api.addCollectionPoint({
        ...pointData,
        icon: formData.image // Add the required icon property using the image URL
      });
      setSuccess(true);
      
      // Redirecionar após 2 segundos
      setTimeout(() => {
        navigate('/pontos');
      }, 2000);

    } catch (err) {
      console.error('Erro ao cadastrar ponto:', err);
      setError(err instanceof Error ? err.message : 'Ocorreu um erro ao cadastrar o ponto de coleta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Cadastrar Ponto de Coleta</h1>

      {success ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <p>Ponto de coleta cadastrado com sucesso! Redirecionando...</p>
        </div>
      ) : null}

      {error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          <p>{error}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Dados do ponto de coleta</h2>
          </div>

          {/* Nome e Descrição */}
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nome *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-gray-700 font-medium mb-2">Descrição</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={3}
            />
          </div>

          {/* Endereço */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-4">Endereço</h2>
          </div>

          <div>
            <label htmlFor="address" className="block text-gray-700 font-medium mb-2">Endereço *</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label htmlFor="zipCode" className="block text-gray-700 font-medium mb-2">CEP</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-gray-700 font-medium mb-2">Cidade *</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label htmlFor="state" className="block text-gray-700 font-medium mb-2">Estado *</label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Selecione um estado</option>
              <option value="AC">Acre</option>
              <option value="AL">Alagoas</option>
              <option value="AP">Amapá</option>
              <option value="AM">Amazonas</option>
              <option value="BA">Bahia</option>
              <option value="CE">Ceará</option>
              <option value="DF">Distrito Federal</option>
              <option value="ES">Espírito Santo</option>
              <option value="GO">Goiás</option>
              <option value="MA">Maranhão</option>
              <option value="MT">Mato Grosso</option>
              <option value="MS">Mato Grosso do Sul</option>
              <option value="MG">Minas Gerais</option>
              <option value="PA">Pará</option>
              <option value="PB">Paraíba</option>
              <option value="PR">Paraná</option>
              <option value="PE">Pernambuco</option>
              <option value="PI">Piauí</option>
              <option value="RJ">Rio de Janeiro</option>
              <option value="RN">Rio Grande do Norte</option>
              <option value="RS">Rio Grande do Sul</option>
              <option value="RO">Rondônia</option>
              <option value="RR">Roraima</option>
              <option value="SC">Santa Catarina</option>
              <option value="SP">São Paulo</option>
              <option value="SE">Sergipe</option>
              <option value="TO">Tocantins</option>
            </select>
          </div>

          {/* Contato */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-4">Contato</h2>
          </div>

          <div>
            <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Telefone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Tipos de Resíduos */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-4">Tipos de Resíduos Aceitos *</h2>
            <p className="text-gray-600 mb-4">Selecione um ou mais tipos de resíduos que seu ponto de coleta aceita:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {wasteTypes.map(type => (
                <div key={type.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`waste-type-${type.id}`}
                    checked={selectedWasteTypes.includes(type.id)}
                    onChange={() => handleWasteTypeToggle(type.id)}
                    className="mr-2 h-5 w-5 text-green-600 focus:ring-green-500"
                  />
                  <label htmlFor={`waste-type-${type.id}`} className="text-gray-700">
                    {type.icon} {type.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Localização no Mapa */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 mt-4">Localização no Mapa *</h2>
            <p className="text-gray-600 mb-4">Clique no mapa para marcar a localização do seu ponto de coleta:</p>
            
            <div className="h-[400px] rounded-lg overflow-hidden mb-4">
              <MapContainer 
                center={[position.latitude, position.longitude]} 
                zoom={13} 
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker position={position} setPosition={setPosition} />
              </MapContainer>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Latitude</label>
                <input
                  type="text"
                  value={position.latitude.toFixed(6)}
                  className="w-full px-4 py-2 border rounded-md bg-gray-100"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Longitude</label>
                <input
                  type="text"
                  value={position.longitude.toFixed(6)}
                  className="w-full px-4 py-2 border rounded-md bg-gray-100"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Botão de Envio */}
          <div className="md:col-span-2 mt-6">
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? 'Cadastrando...' : 'Cadastrar Ponto de Coleta'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RegisterPoint;