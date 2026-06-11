import React, { useState } from 'react';

const FavoriteColor: React.FC = () => {
  const [currentColor, setCurrentColor] = useState<'blue' | 'red'>('blue');

  const handleToggle = () => {
    setCurrentColor((prevColor) => (prevColor === 'blue' ? 'red' : 'blue'));
  };

  const isBlue = currentColor === 'blue';
  
  return (
    <div className="w3-container w3-padding-16 w3-center w3-card-2 w3-margin">
      <h3 className={`w3-text-${currentColor}`}>
        A cor atual é: {isBlue ? 'Azul' : 'Vermelho'}
      </h3>
      <button 
        className={`w3-button w3-${currentColor}`} 
        onClick={handleToggle}
      >
        Mudar para {isBlue ? 'Vermelho' : 'Azul'}
      </button>
    </div>
  );
};

export default FavoriteColor;
