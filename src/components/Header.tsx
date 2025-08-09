import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center">
          <span className="mr-2">♻️</span>
          <span>ColeTec</span>
        </Link>
        
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link to="/" className="hover:text-green-200 transition-colors">
                Início
              </Link>
            </li>
            <li>
              <Link to="/pontos" className="hover:text-green-200 transition-colors">
                Pontos de Coleta
              </Link>
            </li>
            <li>
              <Link to="/cadastrar" className="bg-white text-green-600 px-4 py-2 rounded-md hover:bg-green-100 transition-colors">
                Cadastrar Ponto
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;