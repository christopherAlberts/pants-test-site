import React, { useState } from 'react';
import { useNavigation } from '../Navigation';
import { RoomType, Product } from '../../types';
import { getStyleAdvice } from '../../services/geminiService';

interface OverlayProps {
  selectedProduct: Product | null;
  onCloseProduct: () => void;
}

export const Overlay = ({ selectedProduct, onCloseProduct }: OverlayProps) => {
  const { currentRoom, navigateTo } = useNavigation();
  const [advice, setAdvice] = useState<string>('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskStyle = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await getStyleAdvice(query);
      setAdvice(res);
    } catch (error) {
      console.error('Error getting style advice:', error);
      setAdvice("Just trust your vibes, man. All our linen feels great.");
    } finally {
      setLoading(false);
    }
  };

  const renderEntrance = () => (
    <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/10 backdrop-blur-[2px] pointer-events-auto">
      <div className="text-center">
        <h1 className="text-7xl text-white serif drop-shadow-lg mb-4">Linen & Salt</h1>
        <p className="text-white/80 font-light tracking-[0.2em] uppercase mb-8">Remote Living</p>
        <button 
          onClick={() => navigateTo(RoomType.LIVING_ROOM)}
          className="bg-[#F2EFE9] text-gray-800 px-8 py-3 hover:bg-white transition-all tracking-widest uppercase text-sm shadow-lg"
        >
          Enter House
        </button>
      </div>
    </div>
  );

  const renderLivingRoom = () => (
    <div className="absolute top-[15%] left-0 w-full text-center pointer-events-none">
      <h2 className="text-xl text-gray-600/80 tracking-[0.5em] uppercase font-light">Welcome Home</h2>
    </div>
  );

  const renderWardrobe = () => (
    <div className="absolute top-20 left-10 max-w-xs pointer-events-auto">
      <div className="bg-white/60 backdrop-blur-sm p-6 border border-white/40 shadow-sm rounded-sm">
        <h3 className="text-lg serif text-gray-800 mb-2">Stylist</h3>
        <p className="text-xs text-gray-600 mb-3">Where is the wind taking you?</p>
        <div className="flex gap-2 mb-4">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Beach bonfire..." 
            className="w-full bg-transparent border-b border-gray-400 text-sm p-1 focus:outline-none focus:border-orange-500 text-gray-800 placeholder-gray-500"
          />
          <button 
            onClick={handleAskStyle}
            disabled={loading}
            className="text-xs uppercase bg-gray-800 text-[#F2EFE9] px-3 py-1 hover:bg-orange-600 transition-colors"
          >
            {loading ? '...' : 'Go'}
          </button>
        </div>
        {advice && (
           <p className="text-sm text-orange-800 font-serif italic leading-tight animate-fade-in">
             "{advice}"
           </p>
        )}
      </div>
    </div>
  );

  const renderLibrary = () => (
    <div className="absolute top-1/4 right-[10%] max-w-md ml-auto bg-[#F2EFE9]/95 p-10 shadow-xl border-l-4 border-orange-300">
      <h2 className="text-3xl text-gray-800 mb-6 serif">Slow Down</h2>
      <p className="text-gray-700 leading-loose font-light mb-4">
        We believe in clothes that breathe. Linen & Salt was born from a desire to 
        escape the tight, the synthetic, and the rushed.
      </p>
      <p className="text-gray-700 font-light italic">
        "Time flows differently here."
      </p>
    </div>
  );

  const renderOffice = () => (
    <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 text-center bg-white/80 p-8 min-w-[300px] border border-gray-200 shadow-lg">
      <h2 className="text-2xl text-gray-800 mb-2 serif">Contact</h2>
      <p className="text-gray-600 mb-6 font-light text-sm">hello@linenandsalt.retro</p>
      <div className="flex gap-4 justify-center text-gray-400 text-xs uppercase tracking-widest">
         <span className="hover:text-orange-500 cursor-pointer">Insta</span>
         <span>|</span>
         <span className="hover:text-orange-500 cursor-pointer">Pin</span>
      </div>
    </div>
  );

  const renderProductModal = () => {
    if (!selectedProduct) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
        <div className="bg-[#F2EFE9] p-8 max-w-md w-full shadow-2xl border border-white relative">
           <button onClick={onCloseProduct} className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl">×</button>
           <div className="w-full h-48 mb-6 bg-gray-100 flex items-center justify-center text-gray-400 uppercase tracking-widest shadow-inner" style={{backgroundColor: selectedProduct.color + '20'}}>
              {/* Simulated Image */}
              <div className="w-20 h-32 rounded-sm shadow-md" style={{backgroundColor: selectedProduct.color}}></div>
           </div>
           <h2 className="text-3xl serif text-gray-900 mb-1">{selectedProduct.name}</h2>
           <p className="text-xl text-orange-600 mb-4 serif font-light">${selectedProduct.price}</p>
           <p className="text-gray-700 font-light leading-relaxed mb-6 text-sm">{selectedProduct.description}</p>
           <button className="w-full py-3 bg-gray-800 text-[#F2EFE9] uppercase tracking-widest hover:bg-orange-700 transition-colors text-sm">
             Add to Cart
           </button>
        </div>
      </div>
    );
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {currentRoom === RoomType.OUTSIDE && renderEntrance()}
      {currentRoom === RoomType.LIVING_ROOM && renderLivingRoom()}
      {currentRoom === RoomType.WARDROBE && renderWardrobe()}
      {currentRoom === RoomType.LIBRARY && renderLibrary()}
      {currentRoom === RoomType.OFFICE && renderOffice()}
      {renderProductModal()}
    </div>
  );
};