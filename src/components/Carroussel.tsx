import React, { useState } from 'react';

const Carroussel: React.FC = () => {
  const slides = [
    { url: 'https://www.w3schools.com/w3css/img_la.jpg', caption: 'Los Angeles' },
    { url: 'https://www.w3schools.com/w3css/img_ny.jpg', caption: 'New York' },
    { url: 'https://www.w3schools.com/w3css/img_chicago.jpg', caption: 'Chicago' }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="w3-content w3-display-container w3-margin-top" style={{ maxWidth: '800px' }}>
      {slides.map(({ url, caption }, index) => {
        const isActive = index === currentIndex;
        return (
          <div 
            key={caption} 
            className="mySlides" 
            style={{ display: isActive ? 'block' : 'none' }}
          >
            <img src={url} style={{ width: '100%' }} alt={caption} />
            <div className="w3-display-bottommiddle w3-container w3-text-white w3-padding-32 w3-hide-small">
              <h3>{caption}</h3>
            </div>
          </div>
        );
      })}

      <button className="w3-button w3-black w3-display-left" onClick={goToPrevSlide}>&#10094;</button>
      <button className="w3-button w3-black w3-display-right" onClick={goToNextSlide}>&#10095;</button>
    </div>
  );
};

export default Carroussel;
