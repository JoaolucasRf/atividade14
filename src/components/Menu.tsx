import React from 'react';

const Menu: React.FC = () => {
  const menuItems = [
    { label: 'HOME', href: '#', isHideSmall: false },
    { label: 'PRODUTOS', href: '#produtos', isHideSmall: true },
    { label: 'COR FAVORITA', href: '#color', isHideSmall: true },
  ];

  const categories = ['Eletrônicos', 'Livros', 'Roupas'];

  return (
    <div className="w3-bar w3-black w3-card">
      {menuItems.map((item, index) => (
        <a 
          key={index} 
          href={item.href} 
          className={`w3-bar-item w3-button w3-padding-large ${item.isHideSmall ? 'w3-hide-small' : ''}`}
        >
          {item.label}
        </a>
      ))}
      <div className="w3-dropdown-hover w3-hide-small">
        <button className="w3-padding-large w3-button" title="More">
          CATEGORIAS <i className="fa fa-caret-down"></i>
        </button>     
        <div className="w3-dropdown-content w3-bar-block w3-card-4">
          {categories.map((cat, i) => (
            <a key={i} href="#" className="w3-bar-item w3-button">{cat}</a>
          ))}
        </div>
      </div>
      <a href="javascript:void(0)" className="w3-padding-large w3-hover-red w3-hide-small w3-right">
        <i className="fa fa-search"></i>
      </a>
    </div>
  );
};

export default Menu;
