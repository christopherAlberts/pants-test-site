import React, { useState, Suspense } from 'react';
import { NavigationProvider } from './components/Navigation';
import { Scene } from './components/3d/Scene';
import { Overlay } from './components/UI/Overlay';
import { Product } from './types';
import { Loader } from '@react-three/drei';

const AppContent = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <Suspense fallback={null}>
        <Scene onSelectProduct={setSelectedProduct} />
      </Suspense>
      <Overlay 
        selectedProduct={selectedProduct} 
        onCloseProduct={() => setSelectedProduct(null)} 
      />
      <Loader 
        containerStyles={{ backgroundColor: '#F2EFE9' }}
        innerStyles={{ backgroundColor: '#333', width: 200 }} 
        barStyles={{ backgroundColor: '#E07A5F' }}
        dataInterpolation={(p) => `Loading Vintage Assets ${p.toFixed(0)}%`}
        dataStyles={{ color: '#333', fontFamily: 'Italiana', fontSize: '1.2rem' }}
      />
    </>
  );
};

function App() {
  return (
    <NavigationProvider>
      <div className="w-full h-screen relative bg-[#F2EFE9]">
         <AppContent />
      </div>
    </NavigationProvider>
  );
}

export default App;
