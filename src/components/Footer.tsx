const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold flex items-center">
              <span className="mr-2">♻️</span>
              <span>ColeTec</span>
            </h3>
            <p className="text-gray-400 mt-2">
              Conectando pessoas a pontos de coleta de resíduos
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
            <div>
              <h4 className="text-lg font-semibold mb-2">Contato</h4>
              <p className="text-gray-400">contato@coletec.com.br</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-2">Redes Sociais</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-4 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} ColeTec. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;