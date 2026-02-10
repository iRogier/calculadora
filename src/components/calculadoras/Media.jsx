import React, { useState } from 'react';
import { calcularMedia } from '../../utils/estadisticas';
import ResultadoDisplay from '../ResultadoDisplay';
import ProcedimientoDisplay from '../ProcedimientoDisplay';

const Media = () => {
    const [input, setInput] = useState('');
    const [resultado, setResultado] = useState(null);
    const [pasos, setPasos] = useState([]);
    const [error, setError] = useState('');

    const handleCalcular = () => {
        setError('');
        setResultado(null);
        setPasos([]);

        // Validar input
        if (!input.trim()) {
            setError('Por favor, ingresa valores separados por comas');
            return;
        }

        // Convertir string a array de números
        const valores = input
            .split(',')
            .map(v => v.trim())
            .filter(v => v !== '');

        // Validar que todos sean números
        const numeros = valores.map(v => parseFloat(v));
        if (numeros.some(isNaN)) {
            setError('Todos los valores deben ser números válidos');
            return;
        }

        if (numeros.length === 0) {
            setError('Debes ingresar al menos un valor');
            return;
        }

        // Calcular
        const { resultado: res, pasos: procedimiento } = calcularMedia(numeros);
        setResultado(res);
        setPasos(procedimiento);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleCalcular();
        }
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Calculadora de Media Aritmética
                </h2>
                <p className="text-gray-600 mb-6">
                    Ingresa los valores separados por comas para calcular la media aritmética.
                </p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Valores (separados por comas)
                        </label>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ej: 5, 10, 15, 20, 25"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                        />
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {error}
                        </div>
                    )}

                    <button
                        onClick={handleCalcular}
                        className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        Calcular Media
                    </button>
                </div>
            </div>

            {resultado !== null && (
                <div className="space-y-6 animate-slideUp">
                    <ResultadoDisplay
                        titulo="Media Aritmética"
                        valor={resultado}
                    />
                    <ProcedimientoDisplay pasos={pasos} />
                </div>
            )}
        </div>
    );
};

export default Media;
