import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { WasteType } from '../types';
import { api } from '../services/api';

const Home = () => {
  const [wasteTypes, setWasteTypes] = useState<WasteType[]>([]);

  useEffect(() => {
    const loadWasteTypes = async () => {
      const types = await api.getWasteTypes();
      setWasteTypes(types);
    };

    loadWasteTypes();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-green-600 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Encontre pontos de coleta de resíduos perto de você</h1>
            <p className="text-xl mb-8">Ajude a preservar o meio ambiente descartando seus resíduos de forma correta e sustentável.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/pontos" className="bg-white text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-100 transition-colors text-center">
                Encontrar pontos de coleta
              </Link>
              <Link to="/cadastrar" className="border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition-colors text-center">
                Cadastrar um ponto
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }}></div>
      </section>

      {/* Como Funciona */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Como funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Encontre</h3>
              <p className="text-gray-600">Localize pontos de coleta próximos a você através do nosso mapa interativo.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Prepare</h3>
              <p className="text-gray-600">Separe seus resíduos de acordo com as categorias aceitas pelo ponto de coleta.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Entregue</h3>
              <p className="text-gray-600">Leve seus resíduos até o ponto de coleta e contribua para um mundo mais sustentável.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de Resíduos */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Tipos de resíduos que coletamos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wasteTypes.map((type) => (
              <div key={type.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{type.name}</h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Faça parte da mudança</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">Cadastre um ponto de coleta ou encontre locais para descartar seus resíduos corretamente.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/pontos" className="bg-white text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-100 transition-colors">
              Encontrar pontos de coleta
            </Link>
            <Link to="/cadastrar" className="border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition-colors">
              Cadastrar um ponto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;