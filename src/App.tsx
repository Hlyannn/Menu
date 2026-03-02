import React from 'react';
import { menuItems } from './data';
import { MenuItem } from './components/MenuItem';

function App() {
  // Group menu items by category
  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof menuItems>);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Top Banner / Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute top-12 right-10 w-48 h-48 rounded-full bg-yellow-300 blur-2xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
          <header className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo Left */}
            <div className="w-28 h-28 rounded-full bg-white p-1 shadow-xl shrink-0 transform hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full border-4 border-emerald-500 overflow-hidden bg-stone-50">
                <img src="/images/logo.png" alt="Ti Ti Logo" className="w-full h-full object-cover" />
              </div>
            </div>
            
            {/* Center Titles */}
            <div className="flex flex-col items-center justify-center text-center">
              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-3 drop-shadow-lg">
                Ti Ti
              </h1>
              <h2 className="text-xl md:text-3xl font-semibold text-emerald-50 mb-4 tracking-wide">
                Bubble Milk Tea & Smoothie
              </h2>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-lg md:text-xl font-medium bg-black/20 px-6 py-2 rounded-full backdrop-blur-sm border border-white/20">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  09 797 918 580
                </span>
                <span className="hidden sm:inline text-emerald-300">•</span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  09 787 120 004
                </span>
              </div>
            </div>
            
            {/* Logo Right */}
            <div className="w-28 h-28 rounded-full bg-white p-1 shadow-xl shrink-0 hidden lg:block transform hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full border-4 border-emerald-500 overflow-hidden bg-stone-50">
                <img src="/images/logo.png" alt="Ti Ti Logo" className="w-full h-full object-cover" />
              </div>
            </div>
          </header>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {Object.entries(groupedItems).map(([category, items]) => (
          <section key={category} className="mb-16 last:mb-8">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="text-3xl font-bold text-stone-800 capitalize tracking-tight relative inline-block">
                {category}s
                <span className="absolute -bottom-2 left-0 w-1/2 h-1.5 bg-emerald-500 rounded-full"></span>
              </h3>
              <div className="h-px bg-stone-200 flex-1 mt-2"></div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {items.map(item => (
                <MenuItem key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 text-center">
        <p className="font-medium text-stone-300">Ti Ti Bubble Milk Tea & Smoothie</p>
        <p className="text-sm mt-2">© {new Date().getFullYear()} All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
