import React from 'react';

const Background = () => {
  return (
    <div className="background-container">
      <div className="floating-shapes">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="shape heart"></div>
        ))}
      </div>
    </div>
  );
};

export default Background;
