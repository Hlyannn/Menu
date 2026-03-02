import React from 'react';
import type { MenuItem as MenuItemType } from '../data';

interface Props {
  item: MenuItemType;
}

export const MenuItem: React.FC<Props> = ({ item }) => {
  // Generate a placeholder background color based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Smoothie': return 'bg-yellow-100';
      case 'Bubble': return 'bg-pink-100';
      case 'Soda': return 'bg-orange-100';
      case 'Cheese': return 'bg-green-100';
      case 'Coffee': return 'bg-amber-800 text-white';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="group flex flex-col bg-white rounded-3xl p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 border border-stone-100">
      
      {/* Image Container */}
      <div className="relative w-full aspect-[3/4] mb-5 flex items-end justify-center bg-stone-50 rounded-2xl overflow-hidden pt-4 px-2 group-hover:bg-emerald-50/50 transition-colors duration-300">
        
        {/* Subtle decorative background circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 aspect-square rounded-full bg-emerald-100/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        {/* Product Image or Placeholder */}
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-contain relative z-10 drop-shadow-xl transform group-hover:scale-105 transition-transform duration-500 ease-out"
            style={{ filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.2))' }}
          />
        ) : (
          <div className={`w-[100px] h-[140px] md:w-[120px] md:h-[160px] ${getCategoryColor(item.category)} rounded-b-[40px] rounded-t-sm relative flex items-center justify-center border-x-4 border-b-4 border-t-2 border-white shadow-[0_0_10px_rgba(0,0,0,0.1)] z-10 transform group-hover:scale-105 transition-transform duration-500`}>
            {/* Drink level simulation */}
            <div className="absolute bottom-0 w-full h-[85%] rounded-b-[36px] bg-white/30 backdrop-blur-sm"></div>
            
            {/* Straw placeholder */}
            <div className="absolute top-0 right-4 w-1.5 h-10 bg-stone-800 -translate-y-full origin-bottom transform rotate-12 z-10"></div>
            
            {/* Label on the cup */}
            <div className="w-10 h-10 rounded-full border-2 border-white flex flex-col items-center justify-center bg-white z-10 shadow-sm">
              <span className="text-[9px] font-extrabold text-emerald-600 leading-none">Ti Ti</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Text Info */}
      <div className="flex flex-col flex-1 justify-between">
        <h3 className="text-center font-bold text-stone-800 text-[15px] leading-tight mb-3 px-1 group-hover:text-emerald-600 transition-colors">
          {item.name}
        </h3>
        
        <div className="mt-auto">
          <div className="flex items-center justify-center gap-1 bg-emerald-50 text-emerald-700 py-1.5 px-4 rounded-full w-fit mx-auto border border-emerald-100">
            <span className="font-bold text-sm">{item.price.toLocaleString()}</span>
            <span className="text-xs font-semibold">Ks</span>
          </div>
        </div>
      </div>
      
    </div>
  );
};
