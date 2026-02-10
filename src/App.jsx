import { useState } from 'react';
import Selector from './components/Selector';
import Media from './components/calculadoras/Media';
import Mediana from './components/calculadoras/Mediana';
import Moda from './components/calculadoras/Moda';
import Matriz from './components/calculadoras/Matriz';

function App() {
  const [calculadoraActiva, setCalculadoraActiva] = useState('media');

  const renderCalculadora = () => {
    switch (calculadoraActiva) {
      case 'media':
        return <Media />;
      case 'mediana':
        return <Mediana />;
      case 'moda':
        return <Moda />;
      case 'matriz':
        return <Matriz />;
      default:
        return <Media />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-3 rounded-xl shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Calculadora Estadística y Matricial
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Herramienta profesional para cálculos matemáticos
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Selector
          activo={calculadoraActiva}
          onChange={setCalculadoraActiva}
        />

        <div className="transition-all duration-300">
          {renderCalculadora()}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>Calculadora Estadística y Matricial © 2026</p>
          <p className="mt-1">Desarrollada con React y Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
