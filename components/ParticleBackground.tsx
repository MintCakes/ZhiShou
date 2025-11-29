import React from 'react';

const ParticleBackground: React.FC = () => {

  return (
    <div className="fixed inset-0 z-0">
      {/* 纯黑色背景 */}
      <div className="absolute inset-0 bg-black" />
    </div>
  );
};

export default ParticleBackground;