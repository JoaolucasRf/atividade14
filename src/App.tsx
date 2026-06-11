import React from 'react';
import Menu from './components/Menu';
import Carroussel from './components/Carroussel';
import Tabela from './components/Tabela';
import FavoriteColor from './components/FavoriteColor';
import Footer from './components/Footer';
import produtosData from './data/produtos.json';

const App: React.FC = () => (
  <div>
    <Menu />
    
    <div className="w3-content" style={{ maxWidth: '2000px', marginTop: '46px' }}>
      
      {/* Carousel Section */}
      <section id="home">
        <Carroussel />
      </section>

      {/* Favorite Color Section */}
      <section id="color" className="w3-container w3-content w3-center w3-padding-64" style={{ maxWidth: '800px' }}>
        <h2 className="w3-wide">EXERCÍCIO STATE</h2>
        <p className="w3-opacity"><i>Mudança de cor dinâmica</i></p>
        <FavoriteColor />
      </section>

      {/* Products Table Section */}
      <section id="produtos" className="w3-black">
        <div className="w3-container w3-content w3-padding-64" style={{ maxWidth: '900px' }}>
          <h2 className="w3-wide w3-center">APP PRODUTOS</h2>
          <p className="w3-opacity w3-center"><i>Carga de dados via JSON</i></p><br />
          <Tabela produtos={produtosData} />
        </div>
      </section>

      <Footer />
    </div>
  </div>
);

export default App;
