import React from 'react';
import GameCanvas from './components/GameCanvas';

function App() {
  return (
    <main className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-5xl font-bold tracking-tight text-cyan-400">
          Ojos Danzantes
        </h1>
        <p className="text-lg text-gray-400 mt-2">
          La aventura 3D comienza...
        </p>
      </header>
      <div className="w-full max-w-5xl h-[60vh] md:h-[70vh] rounded-lg shadow-2xl shadow-cyan-500/20 overflow-hidden bg-black">
        <GameCanvas />
      </div>
    </main>
  );
}

export default App;