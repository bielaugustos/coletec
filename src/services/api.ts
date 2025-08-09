import { CollectionPoint, WasteType } from '../types/index';

// Dados simulados de tipos de resíduos
const wasteTypes: WasteType[] = [
  {
    id: 1,
    name: 'Papel e Papelão',
    description: 'Jornais, revistas, caixas e embalagens',
    icon: '📄'
  },
  {
    id: 2,
    name: 'Vidro',
    description: 'Garrafas, potes e frascos',
    icon: '🍶'
  },
  {
    id: 3,
    name: 'Metal',
    description: 'Latas, tampas e materiais de alumínio',
    icon: '🥫'
  },
  {
    id: 4,
    name: 'Plástico',
    description: 'Garrafas, embalagens e sacolas',
    icon: '♳'
  },
  {
    id: 5,
    name: 'Eletrônicos',
    description: 'Computadores, celulares e eletrodomésticos',
    icon: '💻'
  },
  {
    id: 6,
    name: 'Pilhas e Baterias',
    description: 'Pilhas, baterias e acumuladores',
    icon: '🔋'
  },
  {
    id: 7,
    name: 'Óleo de Cozinha',
    description: 'Óleo usado em frituras e preparações',
    icon: '🫗'
  }
];

// Dados simulados de pontos de coleta
const collectionPoints: CollectionPoint[] = [
  {
    id: 1,
    name: 'Ecoponto Central',
    description: 'Centro de reciclagem com coleta de diversos materiais',
    address: 'Av. Paulista, 1000',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01310-100',
    latitude: -23.5673,
    longitude: -46.6494,
    phone: '(11) 3333-4444',
    email: 'contato@ecopontocentral.com.br',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b',
    wasteTypes: [wasteTypes[0], wasteTypes[1], wasteTypes[2], wasteTypes[3]]
  },
  {
    id: 2,
    name: 'Recicla Tudo',
    description: 'Especializado em materiais eletrônicos e baterias',
    address: 'Rua Augusta, 500',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01305-000',
    latitude: -23.5505,
    longitude: -46.6333,
    phone: '(11) 2222-3333',
    email: 'contato@reciclatud.com.br',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09',
    wasteTypes: [wasteTypes[4], wasteTypes[5]]
  },
  {
    id: 3,
    name: 'EcoÓleo',
    description: 'Especializado em coleta de óleo de cozinha usado',
    address: 'Rua Consolação, 250',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01301-000',
    latitude: -23.5505,
    longitude: -46.6522,
    phone: '(11) 4444-5555',
    email: 'contato@ecooleo.com.br',
    image: 'https://images.unsplash.com/photo-1604187351574-c75ca79f5807',
    wasteTypes: [wasteTypes[6]]
  },
  {
    id: 4,
    name: 'Recicla Bem',
    description: 'Centro de reciclagem completo',
    address: 'Av. Brigadeiro Faria Lima, 1500',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01451-000',
    latitude: -23.5677,
    longitude: -46.6922,
    phone: '(11) 5555-6666',
    email: 'contato@reciclabem.com.br',
    image: 'https://images.unsplash.com/photo-1528323273322-d81458248d40',
    wasteTypes: [wasteTypes[0], wasteTypes[1], wasteTypes[2], wasteTypes[3], wasteTypes[4]]
  },
  {
    id: 5,
    name: 'Eco Destino',
    description: 'Coleta seletiva de diversos materiais',
    address: 'Rua Oscar Freire, 800',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01426-000',
    latitude: -23.5616,
    longitude: -46.6709,
    phone: '(11) 6666-7777',
    email: 'contato@ecodestino.com.br',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9',
    wasteTypes: [wasteTypes[0], wasteTypes[1], wasteTypes[2], wasteTypes[3]]
  }
];

// Funções simulando uma API
export const api = {
  // Obter todos os pontos de coleta
  getCollectionPoints: (): Promise<CollectionPoint[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(collectionPoints);
      }, 500);
    });
  },

  // Obter um ponto de coleta específico pelo ID
  getCollectionPointById: (id: number): Promise<CollectionPoint | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const point = collectionPoints.find(point => point.id === id);
        resolve(point);
      }, 500);
    });
  },

  // Obter todos os tipos de resíduos
  getWasteTypes: (): Promise<WasteType[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(wasteTypes);
      }, 500);
    });
  },

  // Filtrar pontos de coleta por tipo de resíduo
  filterPointsByWasteType: (wasteTypeId: number): Promise<CollectionPoint[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = collectionPoints.filter(point => 
          point.wasteTypes.some(type => type.id === wasteTypeId)
        );
        resolve(filtered);
      }, 500);
    });
  },

  // Adicionar um novo ponto de coleta (simulação)
  addCollectionPoint: (point: Omit<CollectionPoint, 'id'>): Promise<CollectionPoint> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newPoint = {
          ...point,
          id: collectionPoints.length + 1
        };
        collectionPoints.push(newPoint);
        resolve(newPoint);
      }, 500);
    });
  }
};